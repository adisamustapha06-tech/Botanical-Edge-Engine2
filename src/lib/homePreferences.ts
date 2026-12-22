import type { AccountRole } from './constants';
import type { Translations } from './i18n';

export type TextSize = 'sm' | 'md' | 'lg' | 'xl';

export type FeatureKey =
  | 'scan'
  | 'mix'
  | 'sell'
  | 'history'
  | 'crop_record'
  | 'farm_records'
  | 'voice'
  | 'codex'
  | 'farm_map'
  | 'browse_harvests'
  | 'post_buy_request'
  | 'my_buy_requests'
  | 'my_orders'
  | 'profile';

export const FARMER_FEATURE_KEYS: FeatureKey[] = [
  'scan',
  'mix',
  'sell',
  'history',
  'crop_record',
  'farm_records',
  'voice',
  'codex',
  'farm_map',
];

export const BUYER_FEATURE_KEYS: FeatureKey[] = [
  'browse_harvests',
  'post_buy_request',
  'my_buy_requests',
  'my_orders',
  'profile',
];

export type GreetingBand = 'morning' | 'afternoon' | 'evening' | 'night';

const STORAGE = {
  shortcutsPrefix: 'bee_shortcuts_v1_',
  hintDismissed: 'bee_shortcuts_hint_seen_v1',
  textSize: 'bee_text_size_v1',
  recentScansPrefix: 'bee_scans_v1_',
} as const;

export interface SavedScanPreview {
  id: string;
  crop: string;
  problem: string;
  date: string;
  photoUrl?: string;
}

/**
 * Returns the greeting band from local hour (0..23).
 * - 5:00 am to 11:59 am: morning
 * - 12:00 pm to 4:59 pm: afternoon
 * - 5:00 pm to 9:59 pm: evening
 * - 10:00 pm to 4:59 am: night
 */
export function getGreetingBand(date: Date = new Date()): GreetingBand {
  const hour = date.getHours();
  if (hour >= 5 && hour <= 11) return 'morning';
  if (hour >= 12 && hour <= 16) return 'afternoon';
  if (hour >= 17 && hour <= 21) return 'evening';
  return 'night';
}

export function getGreetingText(t: Translations, date: Date = new Date()): string {
  const band = getGreetingBand(date);
  switch (band) {
    case 'morning':
      return t.greetMorning;
    case 'afternoon':
      return t.greetAfternoon;
    case 'evening':
      return t.greetEvening;
    case 'night':
    default:
      return t.greetNight;
  }
}

export function getDefaultShortcuts(role: AccountRole): FeatureKey[] {
  return role === 'buyer' ? [...BUYER_FEATURE_KEYS] : [...FARMER_FEATURE_KEYS];
}

export function getSavedShortcuts(userId: string, role: AccountRole): FeatureKey[] {
  const defaults = getDefaultShortcuts(role);
  try {
    const raw = window.localStorage.getItem(`${STORAGE.shortcutsPrefix}${userId}_${role}`);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaults;
    const allowed = new Set(defaults);
    return parsed.filter((k): k is FeatureKey => typeof k === 'string' && allowed.has(k as FeatureKey));
  } catch {
    return defaults;
  }
}

export function saveShortcuts(userId: string, role: AccountRole, keys: FeatureKey[]): void {
  try {
    const allowed = new Set(getDefaultShortcuts(role));
    const clean = keys.filter((k) => allowed.has(k));
    window.localStorage.setItem(`${STORAGE.shortcutsPrefix}${userId}_${role}`, JSON.stringify(clean));
    window.localStorage.setItem(STORAGE.hintDismissed, '1');
  } catch {
    // Ignore storage errors
  }
}

export function hasSeenShortcutsHint(): boolean {
  try {
    return window.localStorage.getItem(STORAGE.hintDismissed) === '1';
  } catch {
    return false;
  }
}

export function dismissShortcutsHint(): void {
  try {
    window.localStorage.setItem(STORAGE.hintDismissed, '1');
  } catch {
    // Ignore storage errors
  }
}

export function getSavedTextSize(): TextSize {
  try {
    const raw = window.localStorage.getItem(STORAGE.textSize);
    if (raw === 'sm' || raw === 'md' || raw === 'lg' || raw === 'xl') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'md';
}

export function saveTextSize(size: TextSize): void {
  try {
    window.localStorage.setItem(STORAGE.textSize, size);
  } catch {
    // Ignore storage errors
  }
}

export function applyTextSizeToDocument(size: TextSize): void {
  const root = document.documentElement;
  if (size === 'sm') {
    root.style.fontSize = '93.75%';
  } else if (size === 'lg') {
    root.style.fontSize = '112.5%';
  } else if (size === 'xl') {
    root.style.fontSize = '125%';
  } else {
    root.style.fontSize = '100%';
  }
}

export function getRecentScans(userId: string): SavedScanPreview[] {
  try {
    const raw = window.localStorage.getItem(`${STORAGE.recentScansPrefix}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedScanPreview[]).slice(0, 3) : [];
  } catch {
    return [];
  }
}
