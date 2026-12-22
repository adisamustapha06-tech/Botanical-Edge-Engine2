/**
 * fullBackup.ts
 *
 * Complete on-device backup, restore, full data deletion, and testing-only
 * limit reset helpers for BEE.
 *
 * Security rule: Backups NEVER contain PINs, PIN salts, or PIN hashes.
 */

import {
  deleteAccountAndData,
  getSavedLanguage,
  getUserRecords,
  saveLanguagePreference,
  saveUserRecords,
  updateProfile,
  type BackupPayload,
  type UserProfile,
  type UserRecords,
} from './accountService';
import {
  getSavedHighContrast,
  getSavedReduceMotion,
  getSavedUserLga,
  getSavedVoiceSettings,
  saveHighContrast,
  saveReduceMotion,
  saveUserLga,
  saveVoiceSettings,
  type VoiceSettings,
} from './appSettings';
import {
  getSavedShortcuts,
  getSavedTextSize,
  saveShortcuts,
  saveTextSize,
  type FeatureKey,
  type TextSize,
} from './homePreferences';
import type { Language } from './constants';

const USER_SCOPED_PREFIXES = [
  'bee_scans_v1_',
  'bee_scan_settings_v1_',
  'bee_rescan_target_v1_',
  'bee_scan_feedback_v1_',
  'bee_mix_calcs_v1_',
  'bee_scan_usage_v1_',
  'bee_crop_records_v1_',
  'bee_crop_record_additions_v1_',
  'bee_farm_records_data_v1_',
  'bee_farm_record_additions_v1_',
  'bee_farm_map_sectors_v1_',
  'bee_farm_map_gps_v1_',
  'bee_farm_map_sample_init_v1_',
  'bee_mkt_shop_profile_v1_',
  'bee_mkt_reports_v1_',
  'bee_mkt_blocked_v1_',
  'bee_mkt_sample_seen_v1_',
  'bee_market_prices_v1_',
  'bee_user_lga_v1_',
] as const;

const GLOBAL_DATA_KEYS = [
  'bee_mkt_products_v1',
  'bee_mkt_orders_v1',
] as const;

export interface FullBackupPayload {
  app: 'BEE';
  version: 2;
  exportedAt: string;
  profile: Omit<UserProfile, 'id' | 'normalizedPhone' | 'termsAcceptedAt'> | null;
  lga: string;
  records: UserRecords;
  scopedData: Record<string, unknown>;
  globalData: Record<string, unknown>;
  settings: {
    language: Language;
    textSize: TextSize;
    highContrast: boolean;
    reduceMotion: boolean;
    voice: VoiceSettings;
    shortcuts: FeatureKey[];
  };
}

export interface FullBackupSummary {
  exportedAt: string;
  version: 1 | 2;
  farmRecordsCount: number;
  buyerRecordsCount: number;
  scansCount: number;
  cropRecordsCount: number;
  hasFarmData: boolean;
  sectorsCount: number;
  hasSettings: boolean;
}

function safeReadJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors cleanly
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors cleanly
  }
}

/**
 * Strip any accidental PIN/hash/salt fields from any nested object before export.
 */
function stripSensitiveKeys(val: unknown): unknown {
  if (Array.isArray(val)) return val.map(stripSensitiveKeys);
  if (!val || typeof val !== 'object') return val;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    const lower = k.toLowerCase();
    if (lower.includes('pinhash') || lower.includes('pinsalt') || lower === 'pin') {
      continue;
    }
    out[k] = stripSensitiveKeys(v);
  }
  return out;
}

export function buildFullBackup(user: UserProfile): FullBackupPayload {
  const scopedData: Record<string, unknown> = {};
  for (const prefix of USER_SCOPED_PREFIXES) {
    const key = `${prefix}${user.id}`;
    const value = safeReadJson(key);
    if (value !== undefined) {
      scopedData[prefix] = stripSensitiveKeys(value);
    }
  }

  const globalData: Record<string, unknown> = {};
  for (const gKey of GLOBAL_DATA_KEYS) {
    const value = safeReadJson(gKey);
    if (value !== undefined) {
      globalData[gKey] = stripSensitiveKeys(value);
    }
  }

  const profileCopy = user.isGuest
    ? null
    : {
        isGuest: false,
        role: user.role,
        fullName: user.fullName,
        phone: user.phone,
        language: user.language,
        state: user.state,
        farmer: user.farmer,
        buyer: user.buyer,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

  return {
    app: 'BEE',
    version: 2,
    exportedAt: new Date().toISOString(),
    profile: profileCopy,
    lga: getSavedUserLga(user.id),
    records: getUserRecords(user.id),
    scopedData,
    globalData,
    settings: {
      language: getSavedLanguage(),
      textSize: getSavedTextSize(),
      highContrast: getSavedHighContrast(),
      reduceMotion: getSavedReduceMotion(),
      voice: getSavedVoiceSettings(),
      shortcuts: getSavedShortcuts(user.id, user.role),
    },
  };
}

export function downloadFullBackup(user: UserProfile): void {
  const payload = buildFullBackup(user);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  const safeName = user.isGuest
    ? 'guest'
    : user.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24) || 'farmer';
  link.href = url;
  link.download = `bee-full-backup-${safeName}-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseAnyBackupFile(
  rawText: string,
): { ok: true; payload: FullBackupPayload | BackupPayload; summary: FullBackupSummary } | { ok: false } {
  if (!rawText || rawText.length > 10_000_000) return { ok: false };
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return { ok: false };
  const obj = parsed as Record<string, unknown>;
  if (obj.app !== 'BEE') return { ok: false };
  if (obj.version !== 1 && obj.version !== 2) return { ok: false };
  if (!obj.records || typeof obj.records !== 'object') return { ok: false };

  const rec = obj.records as Record<string, unknown>;
  const farmRecords = Array.isArray(rec.farmRecords) ? rec.farmRecords : [];
  const buyerRecords = Array.isArray(rec.buyerRecords) ? rec.buyerRecords : [];

  if (obj.version === 1) {
    return {
      ok: true,
      payload: obj as unknown as BackupPayload,
      summary: {
        exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : '',
        version: 1,
        farmRecordsCount: farmRecords.length,
        buyerRecordsCount: buyerRecords.length,
        scansCount: 0,
        cropRecordsCount: 0,
        hasFarmData: false,
        sectorsCount: 0,
        hasSettings: false,
      },
    };
  }

  const scoped =
    obj.scopedData && typeof obj.scopedData === 'object' && !Array.isArray(obj.scopedData)
      ? (obj.scopedData as Record<string, unknown>)
      : {};

  const scans = scoped['bee_scans_v1_'];
  const cropRecs = scoped['bee_crop_records_v1_'];
  const farmData = scoped['bee_farm_records_data_v1_'];
  const sectors = scoped['bee_farm_map_sectors_v1_'];

  return {
    ok: true,
    payload: obj as unknown as FullBackupPayload,
    summary: {
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : '',
      version: 2,
      farmRecordsCount: farmRecords.length,
      buyerRecordsCount: buyerRecords.length,
      scansCount: Array.isArray(scans) ? scans.length : 0,
      cropRecordsCount: Array.isArray(cropRecs) ? cropRecs.length : 0,
      hasFarmData: Boolean(farmData && typeof farmData === 'object'),
      sectorsCount: Array.isArray(sectors) ? sectors.length : 0,
      hasSettings: Boolean(obj.settings && typeof obj.settings === 'object'),
    },
  };
}

export function restoreAnyBackup(
  user: UserProfile,
  payload: FullBackupPayload | BackupPayload,
): { ok: boolean; language?: Language; textSize?: TextSize; highContrast?: boolean; reduceMotion?: boolean } {
  try {
    if (payload.records) {
      saveUserRecords(user.id, {
        farmRecords: Array.isArray(payload.records.farmRecords)
          ? payload.records.farmRecords
          : [],
        buyerRecords: Array.isArray(payload.records.buyerRecords)
          ? payload.records.buyerRecords
          : [],
      });
    }

    if (payload.version === 1) {
      return { ok: true };
    }

    const allowedPrefixes = new Set<string>(USER_SCOPED_PREFIXES);
    if (payload.scopedData && typeof payload.scopedData === 'object') {
      for (const [prefix, val] of Object.entries(payload.scopedData)) {
        if (!allowedPrefixes.has(prefix)) continue;
        safeWriteJson(`${prefix}${user.id}`, stripSensitiveKeys(val));
      }
    }

    const allowedGlobals = new Set<string>(GLOBAL_DATA_KEYS);
    if (payload.globalData && typeof payload.globalData === 'object') {
      for (const [gKey, val] of Object.entries(payload.globalData)) {
        if (!allowedGlobals.has(gKey)) continue;
        safeWriteJson(gKey, stripSensitiveKeys(val));
      }
    }

    if (typeof payload.lga === 'string') {
      saveUserLga(user.id, payload.lga);
    }

    if (payload.profile && !user.isGuest) {
      updateProfile(user.id, {
        fullName: payload.profile.fullName || user.fullName,
        state: payload.profile.state ?? user.state,
        farmer: payload.profile.farmer ?? user.farmer,
        buyer: payload.profile.buyer ?? user.buyer,
        language: payload.profile.language ?? user.language,
      });
    }

    const s = payload.settings;
    if (s) {
      if (s.language === 'en' || s.language === 'yo' || s.language === 'ig' || s.language === 'ha') {
        saveLanguagePreference(s.language);
      }
      if (s.textSize) saveTextSize(s.textSize);
      if (typeof s.highContrast === 'boolean') saveHighContrast(s.highContrast);
      if (typeof s.reduceMotion === 'boolean') saveReduceMotion(s.reduceMotion);
      if (s.voice) saveVoiceSettings(s.voice);
      if (Array.isArray(s.shortcuts)) saveShortcuts(user.id, user.role, s.shortcuts);
      return {
        ok: true,
        language: s.language,
        textSize: s.textSize,
        highContrast: s.highContrast,
        reduceMotion: s.reduceMotion,
      };
    }

    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/**
 * Testing-only: resets the 3 free limit counters (scans this week, crop record
 * additions, farm record additions) for the given user.
 */
export function resetAllTestLimits(userId: string): void {
  safeRemove(`bee_scan_usage_v1_${userId}`);
  safeRemove(`bee_crop_record_additions_v1_${userId}`);
  safeRemove(`bee_farm_record_additions_v1_${userId}`);
}

/**
 * Permanently delete this user's on-device account and all scoped farm, crop,
 * scan, map, and shop data from this phone.
 */
export function deleteAllUserDataOnDevice(userId: string): void {
  for (const prefix of USER_SCOPED_PREFIXES) {
    safeRemove(`${prefix}${userId}`);
  }
  safeRemove(`bee_shortcuts_v1_${userId}_farmer`);
  safeRemove(`bee_shortcuts_v1_${userId}_buyer`);
  deleteAccountAndData(userId);
}
