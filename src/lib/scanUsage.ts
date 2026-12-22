import { FAMILY_EXTRA_SCANS, WEEKLY_SCAN_LIMIT } from './scanConfig';

const STORAGE_KEY_PREFIX = 'bee_scan_usage_v1_';
const WAT_OFFSET_MS = 60 * 60 * 1000; // UTC+1 (Nigerian time, WAT)

export interface ScanUsage {
  weekStart: string;
  used: number;
  limit: number;
  remaining: number;
  isLowWarning: boolean; // <= 20 left
  isCriticalWarning: boolean; // <= 5 left
  limitReached: boolean;
}

interface StoredUsage {
  weekStart: string;
  used: number;
}

/**
 * Compute the Monday 00:00 Nigerian time (WAT, UTC+1) start key for the current week.
 * Works accurately even if the app was closed all week.
 */
export function getWeekStartWAT(now: Date = new Date()): string {
  const watMs = now.getTime() + WAT_OFFSET_MS;
  const watDate = new Date(watMs);
  const day = watDate.getUTCDay(); // 0=Sun, 1=Mon, ..., 6=Sat
  const daysSinceMonday = day === 0 ? 6 : day - 1;
  const mondayWat = new Date(
    Date.UTC(
      watDate.getUTCFullYear(),
      watDate.getUTCMonth(),
      watDate.getUTCDate() - daysSinceMonday,
    ),
  );
  return mondayWat.toISOString().slice(0, 10);
}

function getEffectiveLimit(farmsForFamily = false): number {
  return WEEKLY_SCAN_LIMIT + (farmsForFamily ? FAMILY_EXTRA_SCANS : 0);
}

function readStored(userId: string): StoredUsage | null {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredUsage>;
    if (typeof parsed.weekStart !== 'string' || typeof parsed.used !== 'number') {
      return null;
    }
    return {
      weekStart: parsed.weekStart,
      used: Math.max(0, Math.floor(parsed.used)),
    };
  } catch {
    return null;
  }
}

function writeStored(userId: string, data: StoredUsage): void {
  try {
    window.localStorage.setItem(`${STORAGE_KEY_PREFIX}${userId}`, JSON.stringify(data));
  } catch {
    // Ignore storage errors cleanly
  }
}

/**
 * Read current weekly scan usage, resetting automatically on Monday 12:00 am WAT.
 */
export function getScanUsage(
  userId: string,
  farmsForFamily = false,
  now: Date = new Date(),
): ScanUsage {
  const currentWeek = getWeekStartWAT(now);
  const limit = getEffectiveLimit(farmsForFamily);
  const stored = readStored(userId);
  const used = stored && stored.weekStart === currentWeek ? stored.used : 0;

  if (!stored || stored.weekStart !== currentWeek) {
    writeStored(userId, { weekStart: currentWeek, used: 0 });
  }

  const remaining = Math.max(0, limit - used);
  return {
    weekStart: currentWeek,
    used,
    limit,
    remaining,
    isLowWarning: remaining > 5 && remaining <= 20,
    isCriticalWarning: remaining > 0 && remaining <= 5,
    limitReached: remaining <= 0,
  };
}

/**
 * Check whether the user can perform another real scan this week.
 */
export function canScan(
  userId: string,
  farmsForFamily = false,
  now: Date = new Date(),
): boolean {
  return getScanUsage(userId, farmsForFamily, now).remaining > 0;
}

/**
 * Increment the real weekly scan count (call ONLY after a valid non-demo, non-unclear scan).
 */
export function recordScan(
  userId: string,
  farmsForFamily = false,
  now: Date = new Date(),
): ScanUsage {
  const currentWeek = getWeekStartWAT(now);
  const current = getScanUsage(userId, farmsForFamily, now);
  const nextUsed = current.used + 1;
  writeStored(userId, { weekStart: currentWeek, used: nextUsed });
  return getScanUsage(userId, farmsForFamily, now);
}
