import { UserPlus } from 'lucide-react';
import type { Translations } from '../lib/i18n';

interface GuestBannerProps {
  t: Translations;
  onCreateAccount: () => void;
}

export function GuestBanner({ t, onCreateAccount }: GuestBannerProps) {
  return (
    <div className="rounded-2xl bg-[#FEF3E2] border border-[#F2D19A] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#92400E]">{t.guestBadge}</p>
        <p className="text-sm leading-relaxed text-[#78350F]">{t.guestNote}</p>
      </div>
      <button
        type="button"
        onClick={onCreateAccount}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#14532D] px-4 text-sm font-semibold text-white hover:bg-[#0F3F22] cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
      >
        <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.guestCreateAccountCta}</span>
      </button>
    </div>
  );
}
