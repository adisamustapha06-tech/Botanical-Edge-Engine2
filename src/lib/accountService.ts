/**
 * On-device account & record module for BEE.
 *
 * All account actions live behind this module (createAccount, signIn, signOut,
 * getCurrentUser, etc.) so a remote login service can replace the local storage
 * implementation later without changing any screen components.
 *
 * Security notes:
 * - PINs are never stored in plain text; only a per-account random salt and a
 *   multi-round SHA-256 hash are saved on this device.
 * - After 5 wrong sign-in attempts, sign-in pauses for 60 seconds (persisted).
 * - Import strictly validates every field and blocks unexpected object keys.
 */

import {
  BUYER_TYPES,
  type AccountRole,
  type BuyerType,
  type Language,
} from './constants';

export interface FarmerDetails {
  farmLocation: string;
  farmsForFamily: boolean;
}

export interface BuyerDetails {
  businessName: string;
  buyerType: BuyerType;
  areasServed: string;
  cropsWanted: string[];
}

export interface UserProfile {
  id: string;
  isGuest: boolean;
  role: AccountRole;
  fullName: string;
  phone: string;
  normalizedPhone: string;
  language: Language;
  state: string;
  farmer: FarmerDetails;
  buyer: BuyerDetails;
  termsAcceptedAt: string;
  createdAt: string;
  updatedAt: string;
}

interface StoredAccountRecord {
  profile: UserProfile;
  pinSalt: string;
  pinHash: string;
}

export type FarmRecordStatus = 'growing' | 'harvested' | 'ready' | 'sold';
export type BuyerRecordStatus = 'open' | 'negotiating' | 'fulfilled';
export type RecordUnit = 'bags' | 'kg' | 'tonnes' | 'crates' | 'baskets' | 'tubers';

export interface FarmRecord {
  id: string;
  crop: string;
  quantity: number;
  unit: RecordUnit;
  expectedPrice: number;
  status: FarmRecordStatus;
  notes: string;
  createdAt: string;
}

export interface BuyerRecord {
  id: string;
  crop: string;
  quantity: number;
  unit: RecordUnit;
  targetPrice: number;
  deliveryArea: string;
  status: BuyerRecordStatus;
  notes: string;
  createdAt: string;
}

export interface UserRecords {
  farmRecords: FarmRecord[];
  buyerRecords: BuyerRecord[];
}

export interface BackupPayload {
  app: 'BEE';
  version: 1;
  exportedAt: string;
  profile: Pick<
    UserProfile,
    'role' | 'fullName' | 'phone' | 'language' | 'state' | 'farmer' | 'buyer'
  > | null;
  records: UserRecords;
}

export interface CreateAccountInput {
  role: AccountRole;
  fullName: string;
  phone: string;
  pin: string;
  language: Language;
  state: string;
  farmer: FarmerDetails;
  buyer: BuyerDetails;
  termsAccepted: boolean;
  moveGuestRecords?: boolean;
}

export interface LockoutInfo {
  failedAttempts: number;
  lockedUntil: number | null;
  remainingSeconds: number;
  attemptsLeft: number;
}

export type AccountResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: string; remainingSeconds?: number; attemptsLeft?: number };

const STORAGE_KEYS = {
  accounts: 'bee_accounts_v1',
  session: 'bee_session_v1',
  recordsPrefix: 'bee_records_v1_',
  guestProfile: 'bee_guest_profile_v1',
  lockout: 'bee_lockout_v1',
  language: 'bee_language_v1',
} as const;

const GUEST_ID = 'guest-local';
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 60_000;
const HASH_ITERATIONS = 1000;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly.
  }
}

function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage access errors cleanly.
  }
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function generateSalt(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
}

/**
 * Normalize phone numbers so "+234 803 123 4567" and "08031234567" match.
 */
export function normalizePhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('234') && digits.length === 13) {
    return `0${digits.slice(3)}`;
  }
  return digits;
}

export function isValidPhone(rawPhone: string): boolean {
  const digits = rawPhone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidPin(pin: string): boolean {
  return /^\d{4}$/.test(pin);
}

/**
 * Pure-JS fallback SHA-256 for environments where Web Crypto subtle is unavailable.
 */
function sha256Fallback(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));

  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  let i = 0;
  let j = 0;
  let result = '';
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;

  const isComposite: Record<number, number> = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let padded = ascii + '\x80';
  while ((padded.length % 64) - 56) padded += '\x00';
  for (i = 0; i < padded.length; i++) {
    j = padded.charCodeAt(i);
    if (j >> 8) j &= 0xff;
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

/**
 * Hash a 4-digit PIN with a per-account random salt.
 */
export async function hashPin(pin: string, salt: string): Promise<string> {
  const material = `bee-pin-v1:${salt}:${pin}`;
  if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
    let data = new TextEncoder().encode(material);
    for (let i = 0; i < HASH_ITERATIONS; i++) {
      const digest = await crypto.subtle.digest('SHA-256', data);
      data = new Uint8Array(digest);
    }
    return Array.from(data, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  let hash = material;
  for (let i = 0; i < 120; i++) {
    hash = sha256Fallback(hash);
  }
  return hash;
}

export function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function loadAccounts(): StoredAccountRecord[] {
  const data = readJson<unknown>(STORAGE_KEYS.accounts, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is StoredAccountRecord =>
      Boolean(item) &&
      typeof item === 'object' &&
      'profile' in item &&
      'pinHash' in item &&
      'pinSalt' in item,
  );
}

function saveAccounts(accounts: StoredAccountRecord[]): void {
  writeJson(STORAGE_KEYS.accounts, accounts);
}

function sanitizeString(value: unknown, maxLen = 120): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeCrops(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of value) {
    const clean = sanitizeString(item, 40);
    if (clean && !seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      result.push(clean);
    }
    if (result.length >= 30) break;
  }
  return result;
}

// ---------- Language preference ----------

export function getSavedLanguage(): Language {
  const saved = readJson<string>(STORAGE_KEYS.language, 'en');
  if (saved === 'en' || saved === 'yo' || saved === 'ig' || saved === 'ha') {
    return saved;
  }
  return 'en';
}

export function saveLanguagePreference(lang: Language): void {
  writeJson(STORAGE_KEYS.language, lang);
}

// ---------- Lockout ----------

interface StoredLockout {
  failedAttempts: number;
  lockedUntil: number | null;
}

export function getLockoutInfo(): LockoutInfo {
  const raw = readJson<StoredLockout>(STORAGE_KEYS.lockout, {
    failedAttempts: 0,
    lockedUntil: null,
  });
  const now = Date.now();
  let failedAttempts = Number.isFinite(raw.failedAttempts) ? raw.failedAttempts : 0;
  let lockedUntil = typeof raw.lockedUntil === 'number' ? raw.lockedUntil : null;

  if (lockedUntil !== null && lockedUntil <= now) {
    lockedUntil = null;
    failedAttempts = 0;
    writeJson(STORAGE_KEYS.lockout, { failedAttempts: 0, lockedUntil: null });
  }

  const remainingSeconds =
    lockedUntil !== null ? Math.max(0, Math.ceil((lockedUntil - now) / 1000)) : 0;

  return {
    failedAttempts,
    lockedUntil,
    remainingSeconds,
    attemptsLeft: Math.max(0, MAX_FAILED_ATTEMPTS - failedAttempts),
  };
}

function recordFailedAttempt(): LockoutInfo {
  const current = getLockoutInfo();
  const nextAttempts = current.failedAttempts + 1;
  const lockedUntil =
    nextAttempts >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_MS : null;
  writeJson(STORAGE_KEYS.lockout, {
    failedAttempts: nextAttempts,
    lockedUntil,
  });
  return getLockoutInfo();
}

function clearLockout(): void {
  writeJson(STORAGE_KEYS.lockout, { failedAttempts: 0, lockedUntil: null });
}

// ---------- Core account API ----------

/**
 * Returns the currently signed-in user (or guest profile), or null if signed out.
 */
export function getCurrentUser(): UserProfile | null {
  const sessionId = readJson<string | null>(STORAGE_KEYS.session, null);
  if (!sessionId) return null;

  if (sessionId === GUEST_ID) {
    return getOrCreateGuestProfile(getSavedLanguage());
  }

  const accounts = loadAccounts();
  const match = accounts.find((acc) => acc.profile.id === sessionId);
  if (!match) {
    removeKey(STORAGE_KEYS.session);
    return null;
  }
  return match.profile;
}

export function getOrCreateGuestProfile(language: Language): UserProfile {
  const existing = readJson<UserProfile | null>(STORAGE_KEYS.guestProfile, null);
  if (existing && existing.id === GUEST_ID) {
    return { ...existing, isGuest: true };
  }
  const now = new Date().toISOString();
  const profile: UserProfile = {
    id: GUEST_ID,
    isGuest: true,
    role: 'farmer',
    fullName: 'Guest',
    phone: '',
    normalizedPhone: '',
    language,
    state: '',
    farmer: { farmLocation: '', farmsForFamily: false },
    buyer: {
      businessName: '',
      buyerType: 'market_trader',
      areasServed: '',
      cropsWanted: [],
    },
    termsAcceptedAt: '',
    createdAt: now,
    updatedAt: now,
  };
  writeJson(STORAGE_KEYS.guestProfile, profile);
  return profile;
}

export function continueAsGuest(language: Language, role: AccountRole = 'farmer'): UserProfile {
  const existing = getOrCreateGuestProfile(language);
  const updated: UserProfile = {
    ...existing,
    language,
    role: existing.role || role,
    updatedAt: new Date().toISOString(),
  };
  writeJson(STORAGE_KEYS.guestProfile, updated);
  writeJson(STORAGE_KEYS.session, GUEST_ID);
  saveLanguagePreference(language);
  return updated;
}

export function getGuestRecordCount(): number {
  const records = getUserRecords(GUEST_ID);
  return records.farmRecords.length + records.buyerRecords.length;
}

/**
 * Create a new on-device Farmer or Buyer account with hashed PIN.
 */
export async function createAccount(
  input: CreateAccountInput,
): Promise<AccountResult<{ user: UserProfile; movedGuestCount: number }>> {
  const fullName = sanitizeString(input.fullName, 100);
  const phone = sanitizeString(input.phone, 24);
  const normalizedPhone = normalizePhone(phone);

  if (!fullName) return { ok: false, code: 'errFullName' };
  if (!phone) return { ok: false, code: 'errPhone' };
  if (!isValidPhone(phone)) return { ok: false, code: 'errPhoneInvalid' };
  if (!isValidPin(input.pin)) return { ok: false, code: 'errPinLength' };
  if (!input.state) return { ok: false, code: 'errState' };
  if (!input.termsAccepted) return { ok: false, code: 'errTerms' };
  if (input.role === 'buyer') {
    if (!sanitizeString(input.buyer.businessName, 100)) {
      return { ok: false, code: 'errBusinessName' };
    }
    if (!BUYER_TYPES.includes(input.buyer.buyerType)) {
      return { ok: false, code: 'errBuyerType' };
    }
  }

  const accounts = loadAccounts();
  if (accounts.some((acc) => acc.profile.normalizedPhone === normalizedPhone)) {
    return { ok: false, code: 'errPhoneExists' };
  }

  const now = new Date().toISOString();
  const id = generateId('usr');
  const salt = generateSalt();
  const pinHash = await hashPin(input.pin, salt);

  const profile: UserProfile = {
    id,
    isGuest: false,
    role: input.role,
    fullName,
    phone,
    normalizedPhone,
    language: input.language,
    state: input.state,
    farmer: {
      farmLocation: sanitizeString(input.farmer.farmLocation, 120),
      farmsForFamily: Boolean(input.farmer.farmsForFamily),
    },
    buyer: {
      businessName: sanitizeString(input.buyer.businessName, 100),
      buyerType: BUYER_TYPES.includes(input.buyer.buyerType)
        ? input.buyer.buyerType
        : 'market_trader',
      areasServed: sanitizeString(input.buyer.areasServed, 160),
      cropsWanted: sanitizeCrops(input.buyer.cropsWanted),
    },
    termsAcceptedAt: now,
    createdAt: now,
    updatedAt: now,
  };

  accounts.push({ profile, pinSalt: salt, pinHash });
  saveAccounts(accounts);

  let movedGuestCount = 0;
  if (input.moveGuestRecords) {
    movedGuestCount = migrateGuestRecordsToUser(id);
  }

  writeJson(STORAGE_KEYS.session, id);
  saveLanguagePreference(input.language);
  clearLockout();

  return { ok: true, data: { user: profile, movedGuestCount } };
}

/**
 * Sign in using phone number and 4-digit PIN. Enforces 5-attempt 1-minute lockout.
 */
export async function signIn(
  phone: string,
  pin: string,
): Promise<AccountResult<UserProfile>> {
  const lockout = getLockoutInfo();
  if (lockout.remainingSeconds > 0) {
    return {
      ok: false,
      code: 'errLockout',
      remainingSeconds: lockout.remainingSeconds,
      attemptsLeft: 0,
    };
  }

  const normalizedPhone = normalizePhone(phone);
  if (!phone.trim() || !isValidPhone(phone) || !isValidPin(pin)) {
    const updated = recordFailedAttempt();
    if (updated.remainingSeconds > 0) {
      return {
        ok: false,
        code: 'errLockout',
        remainingSeconds: updated.remainingSeconds,
        attemptsLeft: 0,
      };
    }
    return {
      ok: false,
      code: 'errSignInWrong',
      attemptsLeft: updated.attemptsLeft,
    };
  }

  const accounts = loadAccounts();
  const match = accounts.find((acc) => acc.profile.normalizedPhone === normalizedPhone);
  if (!match) {
    const updated = recordFailedAttempt();
    if (updated.remainingSeconds > 0) {
      return {
        ok: false,
        code: 'errLockout',
        remainingSeconds: updated.remainingSeconds,
        attemptsLeft: 0,
      };
    }
    return {
      ok: false,
      code: 'errSignInWrong',
      attemptsLeft: updated.attemptsLeft,
    };
  }

  const candidateHash = await hashPin(pin, match.pinSalt);
  if (!constantTimeEquals(candidateHash, match.pinHash)) {
    const updated = recordFailedAttempt();
    if (updated.remainingSeconds > 0) {
      return {
        ok: false,
        code: 'errLockout',
        remainingSeconds: updated.remainingSeconds,
        attemptsLeft: 0,
      };
    }
    return {
      ok: false,
      code: 'errSignInWrong',
      attemptsLeft: updated.attemptsLeft,
    };
  }

  clearLockout();
  writeJson(STORAGE_KEYS.session, match.profile.id);
  saveLanguagePreference(match.profile.language);
  return { ok: true, data: match.profile };
}

/**
 * Sign out the current session while keeping the account & records on this device.
 */
export function signOut(): void {
  removeKey(STORAGE_KEYS.session);
}

/**
 * Verify full name + phone number match an on-device account for Forgot PIN flow.
 */
export function verifyAccountForReset(
  fullName: string,
  phone: string,
): AccountResult<{ accountId: string; fullName: string }> {
  const cleanName = fullName.trim().toLowerCase();
  const normPhone = normalizePhone(phone);
  if (!cleanName || !normPhone) {
    return { ok: false, code: 'errResetMismatch' };
  }
  const accounts = loadAccounts();
  const match = accounts.find(
    (acc) =>
      acc.profile.normalizedPhone === normPhone &&
      acc.profile.fullName.trim().toLowerCase() === cleanName,
  );
  if (!match) {
    return { ok: false, code: 'errResetMismatch' };
  }
  return {
    ok: true,
    data: { accountId: match.profile.id, fullName: match.profile.fullName },
  };
}

/**
 * Reset a verified account's PIN and clear any active sign-in lockout.
 */
export async function resetPinForAccount(
  accountId: string,
  fullName: string,
  phone: string,
  newPin: string,
): Promise<AccountResult<true>> {
  if (!isValidPin(newPin)) return { ok: false, code: 'errPinLength' };
  const cleanName = fullName.trim().toLowerCase();
  const normPhone = normalizePhone(phone);

  const accounts = loadAccounts();
  const index = accounts.findIndex(
    (acc) =>
      acc.profile.id === accountId &&
      acc.profile.normalizedPhone === normPhone &&
      acc.profile.fullName.trim().toLowerCase() === cleanName,
  );
  if (index === -1) return { ok: false, code: 'errResetMismatch' };

  const newSalt = generateSalt();
  const newHash = await hashPin(newPin, newSalt);
  accounts[index] = {
    ...accounts[index],
    pinSalt: newSalt,
    pinHash: newHash,
    profile: {
      ...accounts[index].profile,
      updatedAt: new Date().toISOString(),
    },
  };
  saveAccounts(accounts);
  clearLockout();
  return { ok: true, data: true };
}

/**
 * Verify the signed-in account's 4-digit PIN without exposing plain text or hashes.
 * Returns 'no_pin' for guest sessions that have no PIN configured.
 */
export async function verifyCurrentAccountPin(
  userId: string,
  pin: string,
): Promise<'ok' | 'invalid' | 'no_pin'> {
  if (!userId || userId === GUEST_ID) return 'no_pin';
  const accounts = loadAccounts();
  const record = accounts.find((a) => a.profile.id === userId);
  if (!record || !record.pinHash || !record.pinSalt) return 'no_pin';
  if (!isValidPin(pin)) return 'invalid';
  const computed = await hashPin(pin, record.pinSalt);
  return constantTimeEquals(computed, record.pinHash) ? 'ok' : 'invalid';
}

/**
 * Update profile details for the signed-in user or guest.
 */
export function updateProfile(
  userId: string,
  updates: Partial<
    Pick<UserProfile, 'fullName' | 'phone' | 'language' | 'state' | 'role' | 'farmer' | 'buyer'>
  >,
): AccountResult<UserProfile> {
  if (userId === GUEST_ID) {
    const current = getOrCreateGuestProfile(getSavedLanguage());
    const next: UserProfile = {
      ...current,
      fullName: updates.fullName !== undefined ? sanitizeString(updates.fullName, 100) || 'Guest' : current.fullName,
      phone: updates.phone !== undefined ? sanitizeString(updates.phone, 24) : current.phone,
      normalizedPhone:
        updates.phone !== undefined ? normalizePhone(updates.phone) : current.normalizedPhone,
      language: updates.language ?? current.language,
      state: updates.state !== undefined ? updates.state : current.state,
      role: updates.role ?? current.role,
      farmer: updates.farmer
        ? {
            farmLocation: sanitizeString(updates.farmer.farmLocation, 120),
            farmsForFamily: Boolean(updates.farmer.farmsForFamily),
          }
        : current.farmer,
      buyer: updates.buyer
        ? {
            businessName: sanitizeString(updates.buyer.businessName, 100),
            buyerType: BUYER_TYPES.includes(updates.buyer.buyerType)
              ? updates.buyer.buyerType
              : current.buyer.buyerType,
            areasServed: sanitizeString(updates.buyer.areasServed, 160),
            cropsWanted: sanitizeCrops(updates.buyer.cropsWanted),
          }
        : current.buyer,
      updatedAt: new Date().toISOString(),
    };
    writeJson(STORAGE_KEYS.guestProfile, next);
    saveLanguagePreference(next.language);
    return { ok: true, data: next };
  }

  const accounts = loadAccounts();
  const idx = accounts.findIndex((acc) => acc.profile.id === userId);
  if (idx === -1) return { ok: false, code: 'errNoAccountFound' };

  const current = accounts[idx].profile;
  const nextPhone = updates.phone !== undefined ? sanitizeString(updates.phone, 24) : current.phone;
  const nextNormalized = normalizePhone(nextPhone);

  if (updates.phone !== undefined) {
    if (!nextPhone) return { ok: false, code: 'errPhone' };
    if (!isValidPhone(nextPhone)) return { ok: false, code: 'errPhoneInvalid' };
    if (
      nextNormalized !== current.normalizedPhone &&
      accounts.some((acc) => acc.profile.id !== userId && acc.profile.normalizedPhone === nextNormalized)
    ) {
      return { ok: false, code: 'errPhoneExists' };
    }
  }

  const nextName =
    updates.fullName !== undefined ? sanitizeString(updates.fullName, 100) : current.fullName;
  if (!nextName) return { ok: false, code: 'errFullName' };

  const updatedProfile: UserProfile = {
    ...current,
    fullName: nextName,
    phone: nextPhone,
    normalizedPhone: nextNormalized,
    language: updates.language ?? current.language,
    state: updates.state !== undefined ? updates.state : current.state,
    role: updates.role ?? current.role,
    farmer: updates.farmer
      ? {
          farmLocation: sanitizeString(updates.farmer.farmLocation, 120),
          farmsForFamily: Boolean(updates.farmer.farmsForFamily),
        }
      : current.farmer,
    buyer: updates.buyer
      ? {
          businessName: sanitizeString(updates.buyer.businessName, 100),
          buyerType: BUYER_TYPES.includes(updates.buyer.buyerType)
            ? updates.buyer.buyerType
            : current.buyer.buyerType,
          areasServed: sanitizeString(updates.buyer.areasServed, 160),
          cropsWanted: sanitizeCrops(updates.buyer.cropsWanted),
        }
      : current.buyer,
    updatedAt: new Date().toISOString(),
  };

  accounts[idx] = { ...accounts[idx], profile: updatedProfile };
  saveAccounts(accounts);
  saveLanguagePreference(updatedProfile.language);
  return { ok: true, data: updatedProfile };
}

export function switchAccountRole(
  userId: string,
  nextRole: AccountRole,
): AccountResult<UserProfile> {
  return updateProfile(userId, { role: nextRole });
}

export function findAccountProfileById(userId: string): UserProfile | null {
  if (!userId) return null;
  if (userId === GUEST_ID) {
    const raw = readJson<UserProfile | null>(STORAGE_KEYS.guestProfile, null);
    return raw && raw.id === GUEST_ID ? raw : null;
  }
  const match = loadAccounts().find((acc) => acc.profile.id === userId);
  return match ? match.profile : null;
}

export function deleteAccountAndData(userId: string): void {
  if (userId === GUEST_ID) {
    removeKey(`${STORAGE_KEYS.recordsPrefix}${GUEST_ID}`);
    removeKey(STORAGE_KEYS.guestProfile);
    removeKey(STORAGE_KEYS.session);
    return;
  }
  const accounts = loadAccounts().filter((acc) => acc.profile.id !== userId);
  saveAccounts(accounts);
  removeKey(`${STORAGE_KEYS.recordsPrefix}${userId}`);
  const farmCode = readJson<string | null>(`bee_farm_code_v1_${userId}`, null);
  if (farmCode) {
    const idx = readJson<Record<string, string>>('bee_farm_code_index_v1', {});
    if (idx && typeof idx === 'object' && farmCode in idx) {
      delete idx[farmCode];
      writeJson('bee_farm_code_index_v1', idx);
    }
  }
  removeKey(`bee_team_members_v1_${userId}`);
  removeKey(`bee_team_activity_v1_${userId}`);
  removeKey(`bee_farm_code_v1_${userId}`);
  removeKey(STORAGE_KEYS.session);
}

// ---------- Records (Farm & Buyer) ----------

function recordsKey(userId: string): string {
  return `${STORAGE_KEYS.recordsPrefix}${userId}`;
}

export function getUserRecords(userId: string): UserRecords {
  const raw = readJson<unknown>(recordsKey(userId), { farmRecords: [], buyerRecords: [] });
  if (!raw || typeof raw !== 'object') return { farmRecords: [], buyerRecords: [] };
  const obj = raw as Record<string, unknown>;
  return {
    farmRecords: Array.isArray(obj.farmRecords) ? (obj.farmRecords as FarmRecord[]) : [],
    buyerRecords: Array.isArray(obj.buyerRecords) ? (obj.buyerRecords as BuyerRecord[]) : [],
  };
}

export function saveUserRecords(userId: string, records: UserRecords): void {
  writeJson(recordsKey(userId), records);
}

export function addFarmRecord(
  userId: string,
  input: Omit<FarmRecord, 'id' | 'createdAt'>,
): FarmRecord {
  const records = getUserRecords(userId);
  const item: FarmRecord = {
    id: generateId('frm'),
    crop: sanitizeString(input.crop, 60),
    quantity: Math.max(0, Number(input.quantity) || 0),
    unit: input.unit,
    expectedPrice: Math.max(0, Number(input.expectedPrice) || 0),
    status: input.status,
    notes: sanitizeString(input.notes, 240),
    createdAt: new Date().toISOString(),
  };
  records.farmRecords.unshift(item);
  saveUserRecords(userId, records);
  return item;
}

export function deleteFarmRecord(userId: string, recordId: string): UserRecords {
  const records = getUserRecords(userId);
  records.farmRecords = records.farmRecords.filter((r) => r.id !== recordId);
  saveUserRecords(userId, records);
  return records;
}

export function addBuyerRecord(
  userId: string,
  input: Omit<BuyerRecord, 'id' | 'createdAt'>,
): BuyerRecord {
  const records = getUserRecords(userId);
  const item: BuyerRecord = {
    id: generateId('buy'),
    crop: sanitizeString(input.crop, 60),
    quantity: Math.max(0, Number(input.quantity) || 0),
    unit: input.unit,
    targetPrice: Math.max(0, Number(input.targetPrice) || 0),
    deliveryArea: sanitizeString(input.deliveryArea, 120),
    status: input.status,
    notes: sanitizeString(input.notes, 240),
    createdAt: new Date().toISOString(),
  };
  records.buyerRecords.unshift(item);
  saveUserRecords(userId, records);
  return item;
}

export function deleteBuyerRecord(userId: string, recordId: string): UserRecords {
  const records = getUserRecords(userId);
  records.buyerRecords = records.buyerRecords.filter((r) => r.id !== recordId);
  saveUserRecords(userId, records);
  return records;
}

export function migrateGuestRecordsToUser(targetUserId: string): number {
  const guestRecords = getUserRecords(GUEST_ID);
  const count = guestRecords.farmRecords.length + guestRecords.buyerRecords.length;
  if (count === 0) return 0;

  const target = getUserRecords(targetUserId);
  const existingFarmIds = new Set(target.farmRecords.map((r) => r.id));
  const existingBuyerIds = new Set(target.buyerRecords.map((r) => r.id));

  for (const fr of guestRecords.farmRecords) {
    if (!existingFarmIds.has(fr.id)) target.farmRecords.push(fr);
  }
  for (const br of guestRecords.buyerRecords) {
    if (!existingBuyerIds.has(br.id)) target.buyerRecords.push(br);
  }

  saveUserRecords(targetUserId, target);
  removeKey(recordsKey(GUEST_ID));
  return count;
}

// ---------- Manual backup Export & Import ----------

export function buildExportPayload(user: UserProfile): BackupPayload {
  const records = getUserRecords(user.id);
  return {
    app: 'BEE',
    version: 1,
    exportedAt: new Date().toISOString(),
    profile: user.isGuest
      ? null
      : {
          role: user.role,
          fullName: user.fullName,
          phone: user.phone,
          language: user.language,
          state: user.state,
          farmer: user.farmer,
          buyer: user.buyer,
        },
    records,
  };
}

export function exportUserData(user: UserProfile): void {
  const payload = buildExportPayload(user);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  const safeName = user.isGuest
    ? 'guest'
    : user.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || 'account';
  link.href = url;
  link.download = `bee-backup-${safeName}-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const VALID_UNITS: RecordUnit[] = ['bags', 'kg', 'tonnes', 'crates', 'baskets', 'tubers'];
const VALID_FARM_STATUS: FarmRecordStatus[] = ['growing', 'harvested', 'ready', 'sold'];
const VALID_BUYER_STATUS: BuyerRecordStatus[] = ['open', 'negotiating', 'fulfilled'];

export function parseBackupFile(rawText: string): AccountResult<BackupPayload> {
  if (!rawText || rawText.length > 2_000_000) {
    return { ok: false, code: 'importError' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, code: 'importError' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, code: 'importError' };
  }
  const obj = parsed as Record<string, unknown>;
  if (obj.app !== 'BEE' || obj.version !== 1) {
    return { ok: false, code: 'importError' };
  }

  const rawRecords = obj.records;
  if (!rawRecords || typeof rawRecords !== 'object' || Array.isArray(rawRecords)) {
    return { ok: false, code: 'importError' };
  }
  const recObj = rawRecords as Record<string, unknown>;
  const rawFarm = Array.isArray(recObj.farmRecords) ? recObj.farmRecords : [];
  const rawBuyer = Array.isArray(recObj.buyerRecords) ? recObj.buyerRecords : [];

  const farmRecords: FarmRecord[] = [];
  for (const item of rawFarm.slice(0, 500)) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    const crop = sanitizeString(r.crop, 60);
    if (!crop) continue;
    farmRecords.push({
      id: sanitizeString(r.id, 60) || generateId('frm'),
      crop,
      quantity: Math.max(0, Number(r.quantity) || 0),
      unit: VALID_UNITS.includes(r.unit as RecordUnit) ? (r.unit as RecordUnit) : 'bags',
      expectedPrice: Math.max(0, Number(r.expectedPrice) || 0),
      status: VALID_FARM_STATUS.includes(r.status as FarmRecordStatus)
        ? (r.status as FarmRecordStatus)
        : 'growing',
      notes: sanitizeString(r.notes, 240),
      createdAt:
        typeof r.createdAt === 'string' && !Number.isNaN(Date.parse(r.createdAt))
          ? r.createdAt
          : new Date().toISOString(),
    });
  }

  const buyerRecords: BuyerRecord[] = [];
  for (const item of rawBuyer.slice(0, 500)) {
    if (!item || typeof item !== 'object') continue;
    const r = item as Record<string, unknown>;
    const crop = sanitizeString(r.crop, 60);
    if (!crop) continue;
    buyerRecords.push({
      id: sanitizeString(r.id, 60) || generateId('buy'),
      crop,
      quantity: Math.max(0, Number(r.quantity) || 0),
      unit: VALID_UNITS.includes(r.unit as RecordUnit) ? (r.unit as RecordUnit) : 'bags',
      targetPrice: Math.max(0, Number(r.targetPrice) || 0),
      deliveryArea: sanitizeString(r.deliveryArea, 120),
      status: VALID_BUYER_STATUS.includes(r.status as BuyerRecordStatus)
        ? (r.status as BuyerRecordStatus)
        : 'open',
      notes: sanitizeString(r.notes, 240),
      createdAt:
        typeof r.createdAt === 'string' && !Number.isNaN(Date.parse(r.createdAt))
          ? r.createdAt
          : new Date().toISOString(),
    });
  }

  return {
    ok: true,
    data: {
      app: 'BEE',
      version: 1,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      profile: null,
      records: { farmRecords, buyerRecords },
    },
  };
}

export function importUserData(userId: string, payload: BackupPayload): number {
  const current = getUserRecords(userId);
  const existingFarmIds = new Set(current.farmRecords.map((r) => r.id));
  const existingBuyerIds = new Set(current.buyerRecords.map((r) => r.id));
  let added = 0;

  for (const fr of payload.records.farmRecords) {
    if (!existingFarmIds.has(fr.id)) {
      current.farmRecords.push(fr);
      added++;
    }
  }
  for (const br of payload.records.buyerRecords) {
    if (!existingBuyerIds.has(br.id)) {
      current.buyerRecords.push(br);
      added++;
    }
  }
  saveUserRecords(userId, current);
  return added;
}
