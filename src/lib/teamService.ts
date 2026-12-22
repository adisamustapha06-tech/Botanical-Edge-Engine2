/**
 * On-device Team Access & Permissions module for BEE.
 *
 * All team management and permission checks live in this single module
 * (`addMember`, `updatePermissions`, `removeMember`, `signInMember`,
 * `canView`, `canAdd`) so a cloud login service can replace local storage
 * later without changing any screen components.
 *
 * Security notes:
 * - Member PINs are stored only as per-member random salt + multi-round SHA-256 hashes.
 * - Team members never receive the owner's PIN, other members' phone numbers,
 *   export tools, or account deletion options.
 * - This prototype stores all records on one device.
 */

import {
  constantTimeEquals,
  findAccountProfileById,
  generateSalt,
  hashPin,
  isValidPhone,
  isValidPin,
  normalizePhone,
} from './accountService';
import type { FeatureKey } from './homePreferences';

export const FREE_TEAM_MEMBER_LIMIT = 3;

export const TEAM_ROLES = ['manager', 'worker', 'viewer'] as const;
export type TeamRole = (typeof TEAM_ROLES)[number];

export const TEAM_SECTIONS = [
  'crops_scans',
  'plots',
  'inputs',
  'money',
  'workers',
  'equipment',
  'events',
] as const;
export type TeamSection = (typeof TEAM_SECTIONS)[number];

export const ACCESS_LEVELS = ['none', 'view', 'add'] as const;
export type AccessLevel = (typeof ACCESS_LEVELS)[number];

export type TeamPermissions = Record<TeamSection, AccessLevel>;

export interface ActorInfo {
  id: string;
  name: string;
  role: 'owner' | TeamRole;
}

export interface TeamMember {
  id: string;
  ownerId: string;
  fullName: string;
  phone: string;
  normalizedPhone: string;
  role: TeamRole;
  pinSalt: string;
  pinHash: string;
  permissions: TeamPermissions;
  paused: boolean;
  addedAt: string;
  updatedAt: string;
}

/** Public view of a team member without PIN hash or salt. */
export type TeamMemberPublic = Omit<TeamMember, 'pinSalt' | 'pinHash'>;

export interface TeamSession {
  ownerId: string;
  memberId: string;
  memberName: string;
  role: TeamRole;
  farmName: string;
  farmCode: string;
  permissions: TeamPermissions;
  signedInAt: string;
}

export interface TeamActivityEntry {
  id: string;
  ownerId: string;
  actorId: string;
  actorName: string;
  actorRole: 'owner' | TeamRole;
  action: 'added' | 'edited' | 'deleted';
  section: TeamSection | 'team';
  summary: string;
  timestamp: string;
}

export interface AddMemberInput {
  fullName: string;
  phone: string;
  role: TeamRole;
  pin: string;
  permissions?: Partial<TeamPermissions>;
}

export type TeamMutationResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      reason:
        | 'limit_reached'
        | 'invalid_name'
        | 'invalid_phone'
        | 'duplicate_phone'
        | 'invalid_pin'
        | 'not_found'
        | 'storage_error';
    };

export type TeamSignInResult =
  | { ok: true; session: TeamSession }
  | { ok: false; reason: 'invalid_code' | 'invalid_credentials' | 'paused' };

const MEMBERS_PREFIX = 'bee_team_members_v1_';
const ACTIVITY_PREFIX = 'bee_team_activity_v1_';
const FARM_CODE_PREFIX = 'bee_farm_code_v1_';
const FARM_CODE_INDEX_KEY = 'bee_farm_code_index_v1';
const TEAM_SESSION_KEY = 'bee_team_session_v1';
const MAX_ACTIVITY_ENTRIES = 200;

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage access errors.
  }
}

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function sanitizeText(val: unknown, maxLen = 120): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function toPublicMember(member: TeamMember): TeamMemberPublic {
  const { pinSalt: _salt, pinHash: _hash, ...pub } = member;
  void _salt;
  void _hash;
  return pub;
}

/**
 * Default permissions per role.
 * Privacy rule: Money defaults to 'none' (No access) for every non-owner role
 * unless the owner explicitly changes it with the income/expenses warning.
 */
export function getDefaultPermissions(role: TeamRole): TeamPermissions {
  if (role === 'manager') {
    return {
      crops_scans: 'add',
      plots: 'add',
      inputs: 'add',
      money: 'none',
      workers: 'add',
      equipment: 'add',
      events: 'add',
    };
  }
  if (role === 'worker') {
    return {
      crops_scans: 'add',
      plots: 'view',
      inputs: 'none',
      money: 'none',
      workers: 'none',
      equipment: 'none',
      events: 'add',
    };
  }
  return {
    crops_scans: 'view',
    plots: 'view',
    inputs: 'none',
    money: 'none',
    workers: 'none',
    equipment: 'none',
    events: 'view',
  };
}

function normalizePermissions(
  role: TeamRole,
  raw?: Partial<TeamPermissions>,
): TeamPermissions {
  const base = getDefaultPermissions(role);
  if (!raw) return base;
  const out: TeamPermissions = { ...base };
  for (const sec of TEAM_SECTIONS) {
    const val = raw[sec];
    if (val === 'none' || val === 'view' || val === 'add') {
      out[sec] = val;
    }
  }
  return out;
}

function loadRawMembers(ownerId: string): TeamMember[] {
  const raw = readJson<unknown>(`${MEMBERS_PREFIX}${ownerId}`, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (m): m is TeamMember =>
      Boolean(m) &&
      typeof m === 'object' &&
      typeof (m as TeamMember).id === 'string' &&
      typeof (m as TeamMember).pinHash === 'string' &&
      typeof (m as TeamMember).pinSalt === 'string',
  );
}

function saveRawMembers(ownerId: string, members: TeamMember[]): boolean {
  return writeJson(`${MEMBERS_PREFIX}${ownerId}`, members);
}

function generateFarmCode(): string {
  const arr = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < arr.length; i++) {
      arr[i] = Math.floor(Math.random() * 256);
    }
  }
  let code = '';
  for (let i = 0; i < arr.length; i++) {
    code += CODE_CHARS[arr[i] % CODE_CHARS.length];
  }
  return code;
}

export function normalizeFarmCode(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

/**
 * Returns the owner's short shareable farm code, creating one if needed.
 */
export function getOrCreateFarmCode(ownerId: string): string {
  if (!ownerId) return '';
  const existing = readJson<string>(`${FARM_CODE_PREFIX}${ownerId}`, '');
  if (existing && normalizeFarmCode(existing).length >= 4) {
    const clean = normalizeFarmCode(existing);
    const index = readJson<Record<string, string>>(FARM_CODE_INDEX_KEY, {});
    if (index[clean] !== ownerId) {
      index[clean] = ownerId;
      writeJson(FARM_CODE_INDEX_KEY, index);
    }
    return clean;
  }

  const index = readJson<Record<string, string>>(FARM_CODE_INDEX_KEY, {});
  let code = generateFarmCode();
  let guard = 0;
  while (index[code] && index[code] !== ownerId && guard < 20) {
    code = generateFarmCode();
    guard++;
  }
  index[code] = ownerId;
  writeJson(FARM_CODE_INDEX_KEY, index);
  writeJson(`${FARM_CODE_PREFIX}${ownerId}`, code);
  return code;
}

export function findOwnerIdByFarmCode(rawCode: string): string | null {
  const clean = normalizeFarmCode(rawCode);
  if (!clean) return null;
  const index = readJson<Record<string, string>>(FARM_CODE_INDEX_KEY, {});
  return index[clean] || null;
}

function getFarmDisplayName(ownerId: string): string {
  try {
    const raw = readJson<{ profile?: { farmName?: string } }>(
      `bee_farm_records_data_v1_${ownerId}`,
      {},
    );
    const fromRecords = raw?.profile?.farmName?.trim();
    if (fromRecords) return fromRecords;
  } catch {
    // Fall through.
  }
  const ownerProfile = findAccountProfileById(ownerId);
  if (ownerProfile?.fullName) return `${ownerProfile.fullName}'s farm`;
  return 'BEE Farm';
}

// ---------- Team Members CRUD ----------

export function getTeamMembers(ownerId: string): TeamMemberPublic[] {
  if (!ownerId) return [];
  return loadRawMembers(ownerId).map(toPublicMember);
}

export async function addMember(
  ownerId: string,
  input: AddMemberInput,
  limitOverride: number = FREE_TEAM_MEMBER_LIMIT,
): Promise<TeamMutationResult<TeamMemberPublic>> {
  const members = loadRawMembers(ownerId);
  if (members.length >= limitOverride) {
    return { ok: false, reason: 'limit_reached' };
  }

  const fullName = sanitizeText(input.fullName, 100);
  const phone = sanitizeText(input.phone, 24);
  const normPhone = normalizePhone(phone);

  if (!fullName) return { ok: false, reason: 'invalid_name' };
  if (!phone || !isValidPhone(phone)) return { ok: false, reason: 'invalid_phone' };
  if (!isValidPin(input.pin)) return { ok: false, reason: 'invalid_pin' };
  if (members.some((m) => m.normalizedPhone === normPhone)) {
    return { ok: false, reason: 'duplicate_phone' };
  }

  // Ensure owner has a farm code ready to share.
  getOrCreateFarmCode(ownerId);

  const pinSalt = generateSalt();
  const pinHash = await hashPin(input.pin, pinSalt);
  const now = new Date().toISOString();

  const member: TeamMember = {
    id: makeId('mbr'),
    ownerId,
    fullName,
    phone,
    normalizedPhone: normPhone,
    role: input.role,
    pinSalt,
    pinHash,
    permissions: normalizePermissions(input.role, input.permissions),
    paused: false,
    addedAt: now,
    updatedAt: now,
  };

  const next = [member, ...members];
  if (!saveRawMembers(ownerId, next)) {
    return { ok: false, reason: 'storage_error' };
  }

  logTeamActivity(ownerId, {
    actorId: ownerId,
    actorName: findAccountProfileById(ownerId)?.fullName || 'Owner',
    actorRole: 'owner',
    action: 'added',
    section: 'team',
    summary: `Added ${fullName} (${input.role}) to the team`,
  });

  return { ok: true, data: toPublicMember(member) };
}

export function updatePermissions(
  ownerId: string,
  memberId: string,
  permissions: Partial<TeamPermissions>,
  role?: TeamRole,
): TeamMutationResult<TeamMemberPublic> {
  const members = loadRawMembers(ownerId);
  const idx = members.findIndex((m) => m.id === memberId);
  if (idx === -1) return { ok: false, reason: 'not_found' };

  const current = members[idx];
  const nextRole = role ?? current.role;
  const nextPerms = normalizePermissions(nextRole, {
    ...current.permissions,
    ...permissions,
  });

  const updated: TeamMember = {
    ...current,
    role: nextRole,
    permissions: nextPerms,
    updatedAt: new Date().toISOString(),
  };
  members[idx] = updated;
  if (!saveRawMembers(ownerId, members)) {
    return { ok: false, reason: 'storage_error' };
  }

  // Keep active session in sync if this member is currently signed in.
  const active = readJson<TeamSession | null>(TEAM_SESSION_KEY, null);
  if (active && active.ownerId === ownerId && active.memberId === memberId) {
    writeJson(TEAM_SESSION_KEY, {
      ...active,
      role: updated.role,
      permissions: updated.permissions,
    });
  }

  logTeamActivity(ownerId, {
    actorId: ownerId,
    actorName: findAccountProfileById(ownerId)?.fullName || 'Owner',
    actorRole: 'owner',
    action: 'edited',
    section: 'team',
    summary: `Updated access for ${updated.fullName} (${updated.role})`,
  });

  return { ok: true, data: toPublicMember(updated) };
}

export async function resetMemberPin(
  ownerId: string,
  memberId: string,
  newPin: string,
): Promise<TeamMutationResult<TeamMemberPublic>> {
  if (!isValidPin(newPin)) return { ok: false, reason: 'invalid_pin' };
  const members = loadRawMembers(ownerId);
  const idx = members.findIndex((m) => m.id === memberId);
  if (idx === -1) return { ok: false, reason: 'not_found' };

  const newSalt = generateSalt();
  const newHash = await hashPin(newPin, newSalt);
  const updated: TeamMember = {
    ...members[idx],
    pinSalt: newSalt,
    pinHash: newHash,
    updatedAt: new Date().toISOString(),
  };
  members[idx] = updated;
  if (!saveRawMembers(ownerId, members)) {
    return { ok: false, reason: 'storage_error' };
  }

  logTeamActivity(ownerId, {
    actorId: ownerId,
    actorName: findAccountProfileById(ownerId)?.fullName || 'Owner',
    actorRole: 'owner',
    action: 'edited',
    section: 'team',
    summary: `Reset PIN for ${updated.fullName}`,
  });

  return { ok: true, data: toPublicMember(updated) };
}

export function setMemberPaused(
  ownerId: string,
  memberId: string,
  paused: boolean,
): TeamMutationResult<TeamMemberPublic> {
  const members = loadRawMembers(ownerId);
  const idx = members.findIndex((m) => m.id === memberId);
  if (idx === -1) return { ok: false, reason: 'not_found' };

  const updated: TeamMember = {
    ...members[idx],
    paused,
    updatedAt: new Date().toISOString(),
  };
  members[idx] = updated;
  if (!saveRawMembers(ownerId, members)) {
    return { ok: false, reason: 'storage_error' };
  }

  if (paused) {
    const active = readJson<TeamSession | null>(TEAM_SESSION_KEY, null);
    if (active && active.ownerId === ownerId && active.memberId === memberId) {
      removeKey(TEAM_SESSION_KEY);
    }
  }

  logTeamActivity(ownerId, {
    actorId: ownerId,
    actorName: findAccountProfileById(ownerId)?.fullName || 'Owner',
    actorRole: 'owner',
    action: 'edited',
    section: 'team',
    summary: paused
      ? `Paused access for ${updated.fullName}`
      : `Resumed access for ${updated.fullName}`,
  });

  return { ok: true, data: toPublicMember(updated) };
}

export function removeMember(
  ownerId: string,
  memberId: string,
): TeamMutationResult<true> {
  const members = loadRawMembers(ownerId);
  const target = members.find((m) => m.id === memberId);
  if (!target) return { ok: false, reason: 'not_found' };

  const next = members.filter((m) => m.id !== memberId);
  if (!saveRawMembers(ownerId, next)) {
    return { ok: false, reason: 'storage_error' };
  }

  const active = readJson<TeamSession | null>(TEAM_SESSION_KEY, null);
  if (active && active.ownerId === ownerId && active.memberId === memberId) {
    removeKey(TEAM_SESSION_KEY);
  }

  logTeamActivity(ownerId, {
    actorId: ownerId,
    actorName: findAccountProfileById(ownerId)?.fullName || 'Owner',
    actorRole: 'owner',
    action: 'deleted',
    section: 'team',
    summary: `Removed ${target.fullName} from the team`,
  });

  return { ok: true, data: true };
}

// ---------- Team Member Sign-In & Session ----------

export async function signInMember(
  farmCode: string,
  phone: string,
  pin: string,
): Promise<TeamSignInResult> {
  const cleanCode = normalizeFarmCode(farmCode);
  const ownerId = findOwnerIdByFarmCode(cleanCode);
  if (!ownerId) {
    return { ok: false, reason: 'invalid_code' };
  }

  const normPhone = normalizePhone(phone);
  if (!normPhone || !isValidPin(pin)) {
    return { ok: false, reason: 'invalid_credentials' };
  }

  const members = loadRawMembers(ownerId);
  const match = members.find((m) => m.normalizedPhone === normPhone);
  if (!match) {
    return { ok: false, reason: 'invalid_credentials' };
  }

  const candidateHash = await hashPin(pin, match.pinSalt);
  if (!constantTimeEquals(candidateHash, match.pinHash)) {
    return { ok: false, reason: 'invalid_credentials' };
  }

  if (match.paused) {
    return { ok: false, reason: 'paused' };
  }

  const session: TeamSession = {
    ownerId,
    memberId: match.id,
    memberName: match.fullName,
    role: match.role,
    farmName: getFarmDisplayName(ownerId),
    farmCode: cleanCode,
    permissions: normalizePermissions(match.role, match.permissions),
    signedInAt: new Date().toISOString(),
  };

  writeJson(TEAM_SESSION_KEY, session);
  return { ok: true, session };
}

export function getActiveTeamSession(): TeamSession | null {
  const stored = readJson<TeamSession | null>(TEAM_SESSION_KEY, null);
  if (!stored || !stored.ownerId || !stored.memberId) return null;

  const member = loadRawMembers(stored.ownerId).find((m) => m.id === stored.memberId);
  if (!member || member.paused) {
    removeKey(TEAM_SESSION_KEY);
    return null;
  }

  const fresh: TeamSession = {
    ...stored,
    memberName: member.fullName,
    role: member.role,
    farmName: getFarmDisplayName(stored.ownerId),
    permissions: normalizePermissions(member.role, member.permissions),
  };
  return fresh;
}

export function signOutTeamMember(): void {
  removeKey(TEAM_SESSION_KEY);
}

export function isOwnerSession(): boolean {
  return getActiveTeamSession() === null;
}

// ---------- Permission Checks (core API) ----------

function resolvePermissions(
  subject?: TeamSession | TeamPermissions | null,
): TeamPermissions | null {
  if (subject === undefined) {
    const active = getActiveTeamSession();
    return active ? active.permissions : null;
  }
  if (subject === null) return null;
  if ('permissions' in subject && subject.permissions) {
    return subject.permissions;
  }
  return subject as TeamPermissions;
}

/**
 * Returns true if the current user (or provided team session/permissions) can view `section`.
 * Owners always return true.
 */
export function canView(
  section: TeamSection,
  subject?: TeamSession | TeamPermissions | null,
): boolean {
  const perms = resolvePermissions(subject);
  if (!perms) return true;
  const level = perms[section];
  return level === 'view' || level === 'add';
}

/**
 * Returns true if the current user (or provided team session/permissions) can add entries in `section`.
 * Owners always return true.
 */
export function canAdd(
  section: TeamSection,
  subject?: TeamSession | TeamPermissions | null,
): boolean {
  const perms = resolvePermissions(subject);
  if (!perms) return true;
  return perms[section] === 'add';
}

/**
 * Owners can edit any entry.
 * Members with 'add' access can edit their own entries only.
 * 'view' members cannot edit.
 */
export function canEditRecord(
  section: TeamSection,
  addedById: string | undefined,
  session: TeamSession | null,
): boolean {
  if (!session) return true;
  if (!canAdd(section, session)) return false;
  return addedById === session.memberId;
}

/**
 * Owners can delete any entry.
 * Members with 'add' access can delete their own entries only, never other people's entries.
 * 'view' members cannot delete.
 */
export function canDeleteRecord(
  section: TeamSection,
  addedById: string | undefined,
  session: TeamSession | null,
): boolean {
  if (!session) return true;
  if (!canAdd(section, session)) return false;
  return addedById === session.memberId;
}

export function canViewAnyFarmRecordsSection(session: TeamSession | null): boolean {
  if (!session) return true;
  return (
    canView('plots', session) ||
    canView('inputs', session) ||
    canView('money', session) ||
    canView('workers', session) ||
    canView('equipment', session) ||
    canView('events', session)
  );
}

export function canAccessFeature(
  key: FeatureKey,
  session: TeamSession | null,
): boolean {
  if (!session) return true;
  switch (key) {
    case 'scan':
      return canAdd('crops_scans', session);
    case 'mix':
    case 'history':
    case 'crop_record':
      return canView('crops_scans', session);
    case 'farm_records':
      return canViewAnyFarmRecordsSection(session);
    case 'farm_map':
      return canView('plots', session);
    case 'profile':
    case 'sell':
    case 'voice':
    case 'codex':
    case 'browse_harvests':
    case 'post_buy_request':
    case 'my_buy_requests':
    case 'my_orders':
      return false;
    default:
      return false;
  }
}

export function getTeamActor(
  ownerProfile: { id: string; fullName: string; isGuest?: boolean },
  session: TeamSession | null,
): ActorInfo {
  if (session) {
    return {
      id: session.memberId,
      name: session.memberName,
      role: session.role,
    };
  }
  return {
    id: ownerProfile.id,
    name: ownerProfile.isGuest ? 'Owner' : ownerProfile.fullName || 'Owner',
    role: 'owner',
  };
}

// ---------- Team Activity Log ----------

export function getTeamActivity(ownerId: string): TeamActivityEntry[] {
  if (!ownerId) return [];
  const raw = readJson<unknown>(`${ACTIVITY_PREFIX}${ownerId}`, []);
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (entry): entry is TeamActivityEntry =>
      Boolean(entry) && typeof entry === 'object' && typeof (entry as TeamActivityEntry).id === 'string',
  );
}

export function logTeamActivity(
  ownerId: string,
  entry: Omit<TeamActivityEntry, 'id' | 'ownerId' | 'timestamp'> & { timestamp?: string },
): void {
  if (!ownerId) return;
  const list = getTeamActivity(ownerId);
  const full: TeamActivityEntry = {
    ...entry,
    id: makeId('act'),
    ownerId,
    timestamp: entry.timestamp || new Date().toISOString(),
  };
  const next = [full, ...list].slice(0, MAX_ACTIVITY_ENTRIES);
  writeJson(`${ACTIVITY_PREFIX}${ownerId}`, next);
}

export function formatTeamActivityTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = d.getDate();
  const mon = months[d.getMonth()];
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${mon}, ${hh}:${mm}`;
}

export function deleteTeamDataForOwner(ownerId: string): void {
  removeKey(`${MEMBERS_PREFIX}${ownerId}`);
  removeKey(`${ACTIVITY_PREFIX}${ownerId}`);
  const code = readJson<string>(`${FARM_CODE_PREFIX}${ownerId}`, '');
  if (code) {
    const index = readJson<Record<string, string>>(FARM_CODE_INDEX_KEY, {});
    delete index[normalizeFarmCode(code)];
    writeJson(FARM_CODE_INDEX_KEY, index);
  }
  removeKey(`${FARM_CODE_PREFIX}${ownerId}`);
  const active = readJson<TeamSession | null>(TEAM_SESSION_KEY, null);
  if (active && active.ownerId === ownerId) {
    removeKey(TEAM_SESSION_KEY);
  }
}
