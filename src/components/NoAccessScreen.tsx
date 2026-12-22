import { ArrowLeft, ShieldAlert } from 'lucide-react';
import type { Translations } from '../lib/i18n';

interface NoAccessScreenProps {
  t: Translations;
  onBackToHome: () => void;
}

export function NoAccessScreen({ t, onBackToHome }: NoAccessScreenProps) {
  return (
    <section className="max-w-xl mx-auto px-4 py-12">
      <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 text-center space-y-5">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] flex items-center justify-center">
          <ShieldAlert className="h-7 w-7 text-[#B45309]" aria-hidden="true" />
        </div>
        <h1 className="font-display text-[26px] sm:text-[30px] font-black text-[#17201A]">
          {t.tmNoAccessTitle}
        </h1>
        <p className="text-[18px] text-[#4C5950] leading-relaxed">
          {t.tmNoAccessBody}
        </p>
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>
      </div>
    </section>
  );
}
