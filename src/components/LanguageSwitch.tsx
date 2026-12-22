import { LANGUAGES, type Language } from '../lib/constants';

interface LanguageSwitchProps {
  value: Language;
  onChange: (lang: Language) => void;
  ariaLabel?: string;
  compact?: boolean;
}

export function LanguageSwitch({
  value,
  onChange,
  ariaLabel = 'Choose language',
  compact = false,
}: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center rounded-xl bg-[#ECEFE9] p-1 ${
        compact ? 'gap-0.5' : 'gap-1'
      }`}
    >
      {LANGUAGES.map((lang) => {
        const active = value === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => onChange(lang.code)}
            aria-pressed={active}
            title={lang.nativeName}
            className={`min-h-[36px] sm:min-h-[40px] rounded-lg px-2.5 sm:px-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-1 ${
              active
                ? 'bg-[#FFFFFF] text-[#14532D] shadow-sm'
                : 'text-[#4C5950] hover:text-[#17201A]'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
