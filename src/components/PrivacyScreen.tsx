import { ArrowLeft, ShieldCheck } from 'lucide-react';
import type { Translations } from '../lib/i18n';

interface PrivacyScreenProps {
  t: Translations;
  onBack: () => void;
}

export function PrivacyScreen({ t, onBack }: PrivacyScreenProps) {
  const sections = [
    { title: t.prPrivacyCollectTitle, body: t.prPrivacyCollectBody },
    { title: t.prPrivacyWhyTitle, body: t.prPrivacyWhyBody },
    { title: t.prPrivacyWhereTitle, body: t.prPrivacyWhereBody },
    { title: t.prPrivacyDeleteTitle, body: t.prPrivacyDeleteBody },
    { title: t.prPrivacyNdpaTitle, body: t.prPrivacyNdpaBody },
  ];

  return (
    <div className="space-y-6 max-w-3xl pb-8">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] inline-flex items-center gap-2 rounded-xl px-3 -ml-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          <span>{t.prBack}</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17201A]">
          {t.prPrivacyTitleBefore}
          <span className="text-[#4D7C0F]">{t.prPrivacyTitleHighlight}</span>
        </h1>
        <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-[#84CC16]" />

        <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#B45309] bg-[#FEF3C7] px-4 py-2 text-[18px] font-bold text-[#78350F]">
          <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.prPrivacyDraftBadge}</span>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((sec) => (
          <section
            key={sec.title}
            className="rounded-2xl border border-[#DCE3D8] bg-white p-5 sm:p-6 space-y-2"
          >
            <h2 className="font-display text-2xl font-extrabold text-[#14532D]">
              {sec.title}
            </h2>
            <p className="text-[18px] leading-relaxed text-[#17201A]">{sec.body}</p>
          </section>
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="w-full min-h-[56px] rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-6 text-[20px] font-bold text-white cursor-pointer"
      >
        {t.prBack}
      </button>
    </div>
  );
}
