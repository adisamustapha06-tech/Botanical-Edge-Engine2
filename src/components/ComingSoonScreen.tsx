import { ArrowLeft, Lock, Paperclip, Wheat } from 'lucide-react';
import type { HarvestHandoverPayload } from '../lib/cropRecordConfig';
import type { AttachedScanPayload } from './ScanResultScreen';
import type { Translations } from '../lib/i18n';

interface ComingSoonScreenProps {
  t: Translations;
  featureTitle: string;
  isProPreview?: boolean;
  attachedScan?: AttachedScanPayload | null;
  attachedHarvest?: HarvestHandoverPayload | null;
  onBackToHome: () => void;
}

export function ComingSoonScreen({
  t,
  featureTitle,
  isProPreview = false,
  attachedScan = null,
  attachedHarvest = null,
  onBackToHome,
}: ComingSoonScreenProps) {
  return (
    <section className="max-w-2xl mx-auto py-8 sm:py-12">
      <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-10 space-y-6">
        <div className="space-y-3">
          {isProPreview && (
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4D7C0F]">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.proLabel}</span>
            </p>
          )}
          <h1 className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A] leading-tight">
            {featureTitle}
          </h1>
          <p className="text-[18px] sm:text-[20px] text-[#4C5950] leading-relaxed">
            {t.comingSoonBody}
          </p>
          {attachedScan && (
            <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-1.5">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-[#4D7C0F]">
                <Paperclip className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.resAttachedScanTitle}</span>
              </p>
              <p className="font-display text-[20px] font-bold text-[#17201A]">
                {attachedScan.crop} — {attachedScan.problem}
              </p>
              <p className="text-base text-[#4C5950] tabular-nums">
                {attachedScan.date}
                {attachedScan.sector ? ` · ${t.resultSectorLabel} ${attachedScan.sector}` : ''}
                {attachedScan.isDemo ? ` · ${t.demoSampleLabel}` : ''}
              </p>
              {attachedScan.remedies.length > 0 && (
                <p className="text-base text-[#17201A]">
                  {attachedScan.remedies.map((r) => r.active_ingredient).join(', ')}
                </p>
              )}
            </div>
          )}
          {attachedHarvest && (
            <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-1.5">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-[#4D7C0F]">
                <Wheat className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.crSectionHarvest}</span>
              </p>
              <p className="font-display text-[20px] font-bold text-[#17201A]">
                {attachedHarvest.crop}
                {attachedHarvest.variety ? ` (${attachedHarvest.variety})` : ''}
              </p>
              <p className="text-base text-[#4C5950]">
                {attachedHarvest.farmName} · {attachedHarvest.sector}
              </p>
              {(attachedHarvest.quantity || attachedHarvest.harvestDate) && (
                <p className="text-base font-bold text-[#17201A] tabular-nums">
                  {attachedHarvest.quantity ? `${attachedHarvest.quantity} ${attachedHarvest.unit || ''}`.trim() : ''}
                  {attachedHarvest.harvestDate ? ` · ${attachedHarvest.harvestDate}` : ''}
                  {attachedHarvest.qualityGrade ? ` · ${attachedHarvest.qualityGrade.replace('_', ' ')}` : ''}
                </p>
              )}
            </div>
          )}
          {isProPreview && (
            <p className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] text-[#17201A] leading-relaxed">
              {t.proPreviewNote}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="w-full sm:w-auto min-h-[56px] rounded-2xl bg-[#14532D] px-7 text-[20px] font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all inline-flex items-center justify-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>
      </div>
    </section>
  );
}
