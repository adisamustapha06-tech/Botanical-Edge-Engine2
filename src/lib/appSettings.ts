/**
 * appSettings.ts
 *
 * On-device display, accessibility, voice, LGA, PRO-interest, and testing
 * settings for BEE. All settings stay on this phone.
 */

export const BEE_APP_VERSION = '1.0.0';
export const BEE_LAST_UPDATED_FALLBACK = '2026-12-22';

export type VoiceSpeed = 'slow' | 'normal' | 'fast';

export interface VoiceSettings {
  voiceUri: string;
  speed: VoiceSpeed;
}

const KEYS = {
  highContrast: 'bee_high_contrast_v1',
  reduceMotion: 'bee_reduce_motion_v1',
  voice: 'bee_voice_settings_v1',
  proInterest: 'bee_pro_interest_v1',
  testSwitch: 'bee_test_limits_switch_v1',
  lgaPrefix: 'bee_user_lga_v1_',
  lastUpdated: 'bee_app_last_updated_v1',
} as const;

export const VOICE_SPEED_RATES: Record<VoiceSpeed, number> = {
  slow: 0.8,
  normal: 1.0,
  fast: 1.18,
};

function readItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors cleanly
  }
}

export function getSavedHighContrast(): boolean {
  return readItem(KEYS.highContrast) === '1';
}

export function saveHighContrast(enabled: boolean): void {
  writeItem(KEYS.highContrast, enabled ? '1' : '0');
}

export function applyHighContrastToDocument(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  if (enabled) {
    document.documentElement.setAttribute('data-high-contrast', 'true');
  } else {
    document.documentElement.removeAttribute('data-high-contrast');
  }
}

export function getSavedReduceMotion(): boolean {
  return readItem(KEYS.reduceMotion) === '1';
}

export function saveReduceMotion(enabled: boolean): void {
  writeItem(KEYS.reduceMotion, enabled ? '1' : '0');
}

export function applyReduceMotionToDocument(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  if (enabled) {
    document.documentElement.setAttribute('data-reduce-motion', 'true');
  } else {
    document.documentElement.removeAttribute('data-reduce-motion');
  }
}

export function getSavedVoiceSettings(): VoiceSettings {
  const raw = readItem(KEYS.voice);
  if (!raw) return { voiceUri: '', speed: 'normal' };
  try {
    const parsed = JSON.parse(raw) as Partial<VoiceSettings>;
    const speed: VoiceSpeed =
      parsed.speed === 'slow' || parsed.speed === 'normal' || parsed.speed === 'fast'
        ? parsed.speed
        : 'normal';
    return {
      voiceUri: typeof parsed.voiceUri === 'string' ? parsed.voiceUri : '',
      speed,
    };
  } catch {
    return { voiceUri: '', speed: 'normal' };
  }
}

export function saveVoiceSettings(settings: VoiceSettings): void {
  writeItem(KEYS.voice, JSON.stringify(settings));
}

export function getProInterestSaved(): string | null {
  return readItem(KEYS.proInterest);
}

export function saveProInterest(): string {
  const now = new Date().toISOString().slice(0, 10);
  writeItem(KEYS.proInterest, now);
  return now;
}

export function getTestLimitsSwitch(): boolean {
  return readItem(KEYS.testSwitch) === '1';
}

export function saveTestLimitsSwitch(enabled: boolean): void {
  writeItem(KEYS.testSwitch, enabled ? '1' : '0');
}

export function getSavedUserLga(userId: string): string {
  if (!userId) return '';
  return readItem(`${KEYS.lgaPrefix}${userId}`) || '';
}

export function saveUserLga(userId: string, lga: string): void {
  if (!userId) return;
  writeItem(`${KEYS.lgaPrefix}${userId}`, lga.trim().slice(0, 80));
}

export function getLastUpdatedDate(): string {
  return readItem(KEYS.lastUpdated) || BEE_LAST_UPDATED_FALLBACK;
}

export function saveLastUpdatedDate(isoDate: string): void {
  writeItem(KEYS.lastUpdated, isoDate);
}

/**
 * Mask a phone number for privacy on the Profile card (e.g. 0803 ••• 4567).
 */
export function maskPhoneNumber(phone: string): string {
  const trimmed = phone.trim();
  if (!trimmed) return '';
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 7) return '••• ' + digits.slice(-2);
  const start = digits.slice(0, 4);
  const end = digits.slice(-4);
  return `${start} ••• ${end}`;
}
