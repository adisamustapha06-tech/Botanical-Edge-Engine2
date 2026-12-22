import { useEffect } from 'react';
import { Lock, X } from 'lucide-react';
import type { Language } from '../lib/constants';
import type { FeatureKey, TextSize } from '../lib/homePreferences';
import type { Translations } from '../lib/i18n';
import { canAccessFeature, type TeamSession } from '../lib/teamService';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';

interface FullScreenMenuProps {
  open: boolean;
  t: Translations;
  language: Language;
  textSize: TextSize;
  onLanguageChange: (lang: Language) => void;
  onTextSizeChange: (size: TextSize) => void;
  onClose: () => void;
  onSelectHome: () => void;
  onSelectFeature: (key: FeatureKey) => void;
  onSelectProfile: () => void;
  onRequestSignOut: () => void;
  teamSession?: TeamSession | null;
}

export function FullScreenMenu({
  open,
  t,
  language,
  textSize,
  onLanguageChange,
  onTextSizeChange,
  onClose,
  onSelectHome,
  onSelectFeature,
  onSelectProfile,
  onRequestSignOut,
  teamSession = null,
}: FullScreenMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const allFeatureLinks: { key: FeatureKey; label: string; isPro?: boolean }[] = [
    { key: 'scan', label: t.featScanTitle },
    { key: 'mix', label: t.featMixTitle },
    { key: 'history', label: t.featHistoryTitle },
    { key: 'farm_map', label: t.featMapTitle, isPro: true },
    { key: 'sell', label: t.featSellTitle },
    { key: 'crop_record', label: t.featCropRecTitle },
    { key: 'farm_records', label: t.featFarmRecTitle },
    { key: 'voice', label: t.featVoiceTitle },
    { key: 'codex', label: t.featCodexTitle },
  ];
  const featureLinks = allFeatureLinks.filter((item) => canAccessFeature(item.key, teamSession));

  const textSizes: { value: TextSize; label: string }[] = [
    { value: 'sm', label: 'A-' },
    { value: 'md', label: 'A' },
    { value: 'lg', label: 'A+' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.menuTitle}
      className="fixed inset-0 z-50 bg-white flex flex-col overflow-y-auto"
    >
      {/* Menu header */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#E2E7DF] px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <BrandMark size="sm" subtitle={t.brandSubtitle} />
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeMenuLabel}
          className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Plain large-text list */}
      <nav aria-label={t.menuTitle} className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-4 pb-12">
        <ul className="divide-y divide-[#ECEFE9]">
          <li>
            <button
              type="button"
              onClick={() => {
                onSelectHome();
                onClose();
              }}
              className="w-full min-h-[56px] py-3.5 text-left font-display text-[22px] font-bold text-[#14532D] hover:bg-[#F5F6F4] px-2 rounded-xl cursor-pointer"
            >
              {t.navHome}
            </button>
          </li>

          {featureLinks.map((item) => (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => {
                  onSelectFeature(item.key);
                  onClose();
                }}
                className="w-full min-h-[56px] py-3.5 text-left font-display text-[22px] font-bold text-[#17201A] hover:bg-[#F5F6F4] px-2 rounded-xl cursor-pointer flex items-center justify-between gap-3"
              >
                <span>{item.label}</span>
                {item.isPro && (
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[#4D7C0F] shrink-0">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>{t.proLabel}</span>
                  </span>
                )}
              </button>
            </li>
          ))}

          {/* Language inside menu */}
          <li className="py-4 px-2 flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-[22px] font-bold text-[#17201A]">
              {t.menuLanguage}
            </span>
            <LanguageSwitch
              value={language}
              onChange={onLanguageChange}
              ariaLabel={t.menuLanguage}
            />
          </li>

          {/* Text size A-, A, A+ inside menu */}
          <li className="py-4 px-2 flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-[22px] font-bold text-[#17201A]">
              {t.menuTextSize}
            </span>
            <div
              role="group"
              aria-label={t.menuTextSize}
              className="inline-flex items-center gap-1 rounded-xl bg-[#ECEFE9] p-1"
            >
              {textSizes.map((opt) => {
                const active = textSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onTextSizeChange(opt.value)}
                    className={`min-h-[44px] min-w-[52px] rounded-lg px-3 text-[18px] font-bold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
                      active
                        ? 'bg-white text-[#14532D] shadow-sm'
                        : 'text-[#4C5950] hover:text-[#17201A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </li>

          {!teamSession && (
            <li>
              <button
                type="button"
                onClick={() => {
                  onSelectProfile();
                  onClose();
                }}
                className="w-full min-h-[56px] py-3.5 text-left font-display text-[22px] font-bold text-[#17201A] hover:bg-[#F5F6F4] px-2 rounded-xl cursor-pointer"
              >
                {t.profileTitle}
              </button>
            </li>
          )}

          <li>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSignOut();
              }}
              className="w-full min-h-[56px] py-3.5 text-left font-display text-[22px] font-bold text-[#991B1B] hover:bg-[#FEF2F2] px-2 rounded-xl cursor-pointer"
            >
              {t.signOut}
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
