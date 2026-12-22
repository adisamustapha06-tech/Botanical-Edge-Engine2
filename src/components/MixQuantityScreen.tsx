import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  BookmarkCheck,
  Calculator,
  Camera,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  RotateCcw,
  ShieldAlert,
  Sprout,
  Square,
  Volume2,
} from 'lucide-react';
import type { Language } from '../lib/constants';
import { formatMessage, type Translations } from '../lib/i18n';
import {
  calculateMix,
  DEFAULT_PLANTS_PER_HECTARE,
  formatNaira,
  formatNum,
  isSprayRemedy,
  parseDoseRange,
  parseNairaRange,
  validateMixInput,
  type FarmSizeUnit,
  type MixCategory,
  type MixRateUnit,
  type MixResult,
  type MixValidationError,
  type SprayVolumeMode,
} from '../lib/mixCalculator';
import { saveMixCalculation } from '../lib/scanStorage';
import type { AttachedScanPayload } from './ScanResultScreen';

interface MixQuantityScreenProps {
  t: Translations;
  language: Language;
  userId: string;
  activeScan: AttachedScanPayload | null;
  onBackToHome: () => void;
  onOpenScan: () => void;
  onOpenCodex: () => void;
  onSaved?: () => void;
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <h2 className="font-display text-[22px] sm:text-[24px] font-black tracking-tight text-[#17201A] leading-tight">
        {title}
      </h2>
      <div className="mt-1.5 h-1 w-12 rounded-full bg-[#84CC16]" aria-hidden="true" />
    </div>
  );
}

export function MixQuantityScreen({
  t,
  language,
  userId,
  activeScan,
  onBackToHome,
  onOpenScan,
  onOpenCodex,
  onSaved,
}: MixQuantityScreenProps) {
  const initialRemedy = activeScan?.remedies?.[0] ?? null;

  const [selectedRemedyIdx, setSelectedRemedyIdx] = useState(0);
  const [category, setCategory] = useState<MixCategory>(() =>
    initialRemedy ? (isSprayRemedy(initialRemedy) ? 'spray' : 'fertilizer') : 'fertilizer',
  );
  const [productName, setProductName] = useState<string>(
    initialRemedy?.active_ingredient ?? '',
  );
  const [growthStage, setGrowthStage] = useState<string>(
    activeScan?.growthStage ?? '',
  );

  // Farm size inputs
  const [farmSizeRaw, setFarmSizeRaw] = useState('');
  const [farmSizeUnit, setFarmSizeUnit] = useState<FarmSizeUnit>('hectares');
  const [plantsPerHaRaw, setPlantsPerHaRaw] = useState(String(DEFAULT_PLANTS_PER_HECTARE));

  // Rate inputs (NEVER invented — starts blank unless loaded from scan range button or typed)
  const [rateRaw, setRateRaw] = useState('');
  const [rateUnit, setRateUnit] = useState<MixRateUnit>(() => {
    if (initialRemedy) {
      const parsed = parseDoseRange(initialRemedy.typical_dose_range);
      if (parsed?.unit) return parsed.unit;
      return isSprayRemedy(initialRemedy) ? 'ml_per_15l' : 'kg_per_hectare';
    }
    return 'kg_per_hectare';
  });

  // Spray inputs
  const [knapsackRaw, setKnapsackRaw] = useState('15');
  const [sprayVolumeMode, setSprayVolumeMode] = useState<SprayVolumeMode>('l_per_hectare');
  const [sprayLHaRaw, setSprayLHaRaw] = useState('');
  const [tanksPlotRaw, setTanksPlotRaw] = useState('');

  // Optional shop price & waiting period (NEVER guessed)
  const [shopPriceRaw, setShopPriceRaw] = useState('');
  const [shopPackRaw, setShopPackRaw] = useState(() => (category === 'fertilizer' ? '50' : '1000'));
  const [waitingDaysRaw, setWaitingDaysRaw] = useState('');

  // Result & UI state
  const [errors, setErrors] = useState<MixValidationError[]>([]);
  const [result, setResult] = useState<MixResult | null>(null);
  const [showWorking, setShowWorking] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState('');

  const activeRemedy = activeScan?.remedies?.[selectedRemedyIdx] ?? null;
  const parsedRange = useMemo(
    () => parseDoseRange(activeRemedy?.typical_dose_range),
    [activeRemedy],
  );
  const parsedPrice = useMemo(
    () => parseNairaRange(activeRemedy?.estimated_cost_naira),
    [activeRemedy],
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const applyRemedySelection = (idx: number) => {
    const rem = activeScan?.remedies?.[idx];
    if (!rem) return;
    setSelectedRemedyIdx(idx);
    const nextCat: MixCategory = isSprayRemedy(rem) ? 'spray' : 'fertilizer';
    setCategory(nextCat);
    setProductName(rem.active_ingredient);
    const parsed = parseDoseRange(rem.typical_dose_range);
    if (parsed?.unit) {
      setRateUnit(parsed.unit);
    } else {
      setRateUnit(nextCat === 'spray' ? 'ml_per_15l' : 'kg_per_hectare');
    }
    setRateRaw('');
    setShopPackRaw(nextCat === 'fertilizer' ? '50' : '1000');
    setResult(null);
    setErrors([]);
    setSavedNotice('');
  };

  const handleCategoryChange = (next: MixCategory) => {
    setCategory(next);
    setRateUnit(next === 'spray' ? 'ml_per_15l' : 'kg_per_hectare');
    setShopPackRaw(next === 'fertilizer' ? '50' : '1000');
    setRateRaw('');
    setResult(null);
    setErrors([]);
    setSavedNotice('');
  };

  const getFieldError = (field: MixValidationError['field']): string | null => {
    const err = errors.find((e) => e.field === field);
    if (!err) return null;
    if (err.code === 'required') {
      return field === 'rate' ? t.mixErrMissingRate : t.mixErrRequired;
    }
    if (err.code === 'non_positive') return t.mixErrPositive;
    if (err.code === 'too_large') return t.mixErrTooLarge;
    return t.mixErrRequired;
  };

  const parseOptNum = (raw: string): number | undefined => {
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : NaN;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice('');
    setSpeechNotice('');

    const farmSize = farmSizeRaw.trim() ? Number(farmSizeRaw.trim()) : NaN;
    const rate = rateRaw.trim() ? Number(rateRaw.trim()) : NaN;
    const plantsPerHectare = parseOptNum(plantsPerHaRaw);
    const knapsackLitres = category === 'spray' ? parseOptNum(knapsackRaw) : undefined;
    const sprayLitresPerHectare =
      category === 'spray' && sprayVolumeMode === 'l_per_hectare'
        ? parseOptNum(sprayLHaRaw)
        : undefined;
    const tanksPerPlot =
      category === 'spray' && sprayVolumeMode === 'tanks_per_plot'
        ? parseOptNum(tanksPlotRaw)
        : undefined;
    const shopPriceNaira = parseOptNum(shopPriceRaw);
    const shopPackSize = shopPriceNaira !== undefined ? parseOptNum(shopPackRaw) : undefined;
    const waitingPeriodDays = parseOptNum(waitingDaysRaw);

    const input = {
      category,
      productName,
      farmSize,
      farmSizeUnit,
      plantsPerHectare,
      growthStage,
      rate,
      rateUnit,
      knapsackLitres,
      sprayVolumeMode,
      sprayLitresPerHectare,
      tanksPerPlot,
      shopPriceNaira,
      shopPackSize,
      estimatedPriceMin: parsedPrice?.min,
      estimatedPriceMax: parsedPrice?.max,
      waitingPeriodDays,
    };

    const nextErrors = validateMixInput(input);
    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      setResult(null);
      return;
    }

    const calculated = calculateMix(input);
    setResult(calculated);
    setShowWorking(false);
    window.scrollTo({ top: document.body.scrollHeight / 3, behavior: 'smooth' });
  };

  const formatTotalDisplay = (res: MixResult): string => {
    if (res.category === 'fertilizer') {
      return `${formatNum(res.totalKg ?? 0, 2)} kg (${formatNum(res.totalGrams ?? 0, 0)} g)`;
    }
    const unit = res.productUnit ?? 'ml';
    return `${formatNum(res.totalProductAmount ?? 0, 1)} ${unit}`;
  };

  const formatCostDisplay = (res: MixResult): string | undefined => {
    if (res.exactCostNaira !== undefined) return formatNaira(res.exactCostNaira);
    if (res.estimatedCostMin !== undefined && res.estimatedCostMax !== undefined) {
      return `${formatNaira(res.estimatedCostMin)} – ${formatNaira(res.estimatedCostMax)}`;
    }
    return undefined;
  };

  const handleSaveCalculation = () => {
    if (!result) return;
    const totalDisplay = formatTotalDisplay(result);
    const costDisplay = formatCostDisplay(result);
    const summaryText =
      result.category === 'fertilizer'
        ? `${t.mixAmountPerPlant}: ${formatNum(result.amountPerPlantG ?? 0, 1)} g · ${t.mixAmountPerHa}: ${formatNum(result.amountPerHectareKg ?? 0, 1)} kg/ha`
        : `${t.mixProductPerTank}: ${formatNum(result.productPerTank ?? 0, 1)} ${result.productUnit ?? 'ml'} · ${t.mixTanksNeeded}: ${formatNum(result.tanksNeeded ?? 0, 1)}`;

    saveMixCalculation(userId, {
      scanId: activeScan?.scanId,
      productName: result.productName,
      category: result.category,
      summaryText,
      totalDisplay,
      costDisplay,
      safeHarvestDate: result.safeHarvestDate,
    });
    setSavedNotice(t.mixSavedToast);
    onSaved?.();
  };

  // Speak safety warning FIRST, then amounts TWICE!
  const handleToggleSpeech = () => {
    if (!result) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice(t.speechNotSupported);
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    setSpeechNotice('');
    window.speechSynthesis.cancel();

    const safetyFirst = `${t.resSpeechSafetyPrefix} ${t.footerSafetyNote} ${t.mixProperMeasureNote}`;
    const amountsText =
      result.category === 'fertilizer'
        ? [
            result.productName,
            `${t.mixAmountPerPlant}: ${formatNum(result.amountPerPlantG ?? 0, 1)} grams`,
            `${t.mixAmountPerHa}: ${formatNum(result.amountPerHectareKg ?? 0, 1)} kilograms`,
            `${t.mixTotalForFarm}: ${formatNum(result.totalKg ?? 0, 2)} kilograms`,
          ].join('. ')
        : [
            result.productName,
            `${t.mixProductPerTank}: ${formatNum(result.productPerTank ?? 0, 1)} ${result.productUnit === 'g' ? 'grams' : 'millilitres'}`,
            `${t.mixTanksNeeded}: ${formatNum(result.tanksNeeded ?? 0, 1)}`,
            `${t.mixTotalSprayVol}: ${formatNum(result.totalSprayVolumeL ?? 0, 1)} litres`,
            `${t.mixTotalProduct}: ${formatNum(result.totalProductAmount ?? 0, 1)} ${result.productUnit === 'g' ? 'grams' : 'millilitres'}`,
          ].join('. ');

    const waitLine = result.safeHarvestDate
      ? formatMessage(t.mixWaitHarvestLine, { date: result.safeHarvestDate })
      : '';

    const fullText = [
      safetyFirst,
      amountsText,
      t.mixSpeechRepeatHint,
      amountsText,
      waitLine,
    ]
      .filter(Boolean)
      .join('. ');

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = SPEECH_LANG_MAP[language] || 'en-NG';
    utterance.rate = 0.85;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const rateOptions: { value: MixRateUnit; label: string }[] =
    category === 'fertilizer'
      ? [
          { value: 'kg_per_hectare', label: t.mixRateKgPerHa },
          { value: 'g_per_plant', label: t.mixRateGPerPlant },
        ]
      : [
          { value: 'ml_per_15l', label: t.mixRateMlPer15L },
          { value: 'g_per_15l', label: t.mixRateGPer15L },
          { value: 'ml_per_litre', label: t.mixRateMlPerL },
          { value: 'g_per_litre', label: t.mixRateGPerL },
          { value: 'l_per_hectare', label: t.mixRateLPerHa },
          { value: 'kg_per_hectare', label: t.mixRateKgPerHa },
        ];

  return (
    <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6 pb-8">
      {/* Header */}
      <section className="space-y-2">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-1 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <div>
          <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
            {t.mixTitleBefore}
            <span className="text-[#4D7C0F]">{t.mixTitleHighlight}</span>
          </h1>
          <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
          <p className="mt-3 text-[18px] text-[#4C5950] leading-relaxed">
            {t.mixSubtitle}
          </p>
        </div>
      </section>

      {/* Active scan banner OR "No active scan yet" card */}
      {activeScan ? (
        <section className="rounded-3xl bg-[#F0F9E4] border border-[#D9EDB8] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-[#4D7C0F]">{t.resAttachedScanTitle}</p>
              <p className="font-display text-[22px] font-bold text-[#17201A]">
                {activeScan.crop} — {activeScan.problem}
              </p>
              <p className="text-base text-[#4C5950] tabular-nums">
                {activeScan.date}
                {activeScan.sector ? ` · ${t.resultSectorLabel} ${activeScan.sector}` : ''}
                {activeScan.isDemo ? ` · ${t.demoSampleLabel}` : ''}
              </p>
            </div>
          </div>

          {activeScan.remedies.length > 1 && (
            <div className="space-y-2 pt-2 border-t border-[#D9EDB8]">
              <p className="text-base font-bold text-[#17201A]">{t.mixSelectRemedyLabel}</p>
              <div className="flex flex-wrap gap-2">
                {activeScan.remedies.map((rem, idx) => (
                  <button
                    key={`${rem.active_ingredient}-${idx}`}
                    type="button"
                    onClick={() => applyRemedySelection(idx)}
                    className={`min-h-[48px] rounded-xl border-2 px-4 text-base font-bold cursor-pointer transition-colors ${
                      selectedRemedyIdx === idx
                        ? 'border-[#14532D] bg-[#14532D] text-white'
                        : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
                    }`}
                  >
                    {rem.active_ingredient}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-[22px] font-bold text-[#17201A]">
              {t.mixNoActiveScanTitle}
            </h2>
            <p className="text-[18px] text-[#4C5950] leading-relaxed">
              {t.mixNoActiveScanBody}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onOpenScan}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.featScanTitle}</span>
            </button>
            <button
              type="button"
              onClick={onOpenCodex}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.mixOpenCodexBtn}</span>
            </button>
          </div>
          <p className="text-base font-bold text-[#4D7C0F] pt-1">{t.mixOrPickByHand}</p>
        </section>
      )}

      {/* Inputs Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5"
      >
        {/* Category toggle: Fertilizer vs Spray */}
        <div className="space-y-2">
          <p className="text-[18px] font-bold text-[#17201A]">{t.mixCategoryLabel}</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleCategoryChange('fertilizer')}
              aria-pressed={category === 'fertilizer'}
              className={`min-h-[56px] rounded-2xl border-2 px-4 text-[18px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                category === 'fertilizer'
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
              }`}
            >
              <Sprout
                className={`h-5 w-5 shrink-0 ${category === 'fertilizer' ? 'text-[#A3E635]' : 'text-[#4D7C0F]'}`}
                aria-hidden="true"
              />
              <span>{t.mixFertilizerBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCategoryChange('spray')}
              aria-pressed={category === 'spray'}
              className={`min-h-[56px] rounded-2xl border-2 px-4 text-[18px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                category === 'spray'
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
              }`}
            >
              <FlaskConical
                className={`h-5 w-5 shrink-0 ${category === 'spray' ? 'text-[#A3E635]' : 'text-[#4D7C0F]'}`}
                aria-hidden="true"
              />
              <span>{t.mixSprayBtn}</span>
            </button>
          </div>
        </div>

        {/* Product Name & Growth Stage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="mix-product-input" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixProductNameLabel}
            </label>
            <input
              id="mix-product-input"
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value.slice(0, 80))}
              placeholder={t.mixProductNamePlaceholder}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mix-stage-input" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixGrowthStageLabel}
            </label>
            <input
              id="mix-stage-input"
              type="text"
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value.slice(0, 60))}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
          </div>
        </div>

        {/* Farm size + unit */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="mix-size-input" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixFarmSizeLabel}
            </label>
            <input
              id="mix-size-input"
              type="number"
              step="any"
              inputMode="decimal"
              value={farmSizeRaw}
              onChange={(e) => setFarmSizeRaw(e.target.value)}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
            {getFieldError('farmSize') && (
              <p role="alert" className="text-base font-bold text-[#991B1B] flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{getFieldError('farmSize')}</span>
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mix-size-unit" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixFarmUnitLabel}
            </label>
            <select
              id="mix-size-unit"
              value={farmSizeUnit}
              onChange={(e) => setFarmSizeUnit(e.target.value as FarmSizeUnit)}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              <option value="hectares">{t.mixUnitHectares}</option>
              <option value="sqm">{t.mixUnitSqm}</option>
              <option value="plants">{t.mixUnitPlants}</option>
            </select>
          </div>
        </div>

        {/* Plants per hectare (shown for fertilizers to transparently convert plants <-> ha) */}
        {category === 'fertilizer' && (
          <div className="space-y-1.5">
            <label htmlFor="mix-pph-input" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixPlantsPerHaLabel}
            </label>
            <input
              id="mix-pph-input"
              type="number"
              step="1"
              inputMode="numeric"
              value={plantsPerHaRaw}
              onChange={(e) => setPlantsPerHaRaw(e.target.value)}
              className="w-full sm:w-1/2 min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
            {getFieldError('plantsPerHectare') && (
              <p role="alert" className="text-base font-bold text-[#991B1B]">
                {getFieldError('plantsPerHectare')}
              </p>
            )}
          </div>
        )}

        {/* Label rate + unit */}
        <div className="space-y-3">
          {activeRemedy?.typical_dose_range && (
            <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-2.5">
              <p className="text-base font-bold text-[#4D7C0F]">{t.mixScanRangeHint}</p>
              <p className="text-[18px] font-bold text-[#17201A]">
                {activeRemedy.typical_dose_range}
              </p>
              {parsedRange && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRateRaw(String(parsedRange.min));
                      if (parsedRange.unit) setRateUnit(parsedRange.unit);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#14532D] bg-white px-3.5 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
                  >
                    {t.mixUseLowBtn} ({formatNum(parsedRange.min, 1)})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const mid = Math.round(((parsedRange.min + parsedRange.max) / 2) * 10) / 10;
                      setRateRaw(String(mid));
                      if (parsedRange.unit) setRateUnit(parsedRange.unit);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#14532D] bg-white px-3.5 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
                  >
                    {t.mixUseMidBtn} ({formatNum((parsedRange.min + parsedRange.max) / 2, 1)})
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRateRaw(String(parsedRange.max));
                      if (parsedRange.unit) setRateUnit(parsedRange.unit);
                    }}
                    className="min-h-[44px] rounded-xl border border-[#14532D] bg-white px-3.5 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
                  >
                    {t.mixUseHighBtn} ({formatNum(parsedRange.max, 1)})
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="mix-rate-input" className="block text-[18px] font-bold text-[#17201A]">
                {t.mixLabelRateLabel}
              </label>
              <input
                id="mix-rate-input"
                type="number"
                step="any"
                inputMode="decimal"
                value={rateRaw}
                onChange={(e) => setRateRaw(e.target.value)}
                className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
              {getFieldError('rate') && (
                <p role="alert" className="text-base font-bold text-[#991B1B] flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{getFieldError('rate')}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="mix-rate-unit" className="block text-[18px] font-bold text-[#17201A]">
                {t.mixRateUnitLabel}
              </label>
              <select
                id="mix-rate-unit"
                value={rateUnit}
                onChange={(e) => setRateUnit(e.target.value as MixRateUnit)}
                className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                {rateOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Spray-only fields */}
        {category === 'spray' && (
          <div className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="mix-knapsack-input" className="block text-[18px] font-bold text-[#17201A]">
                {t.mixKnapsackLabel}
              </label>
              <input
                id="mix-knapsack-input"
                type="number"
                step="any"
                inputMode="decimal"
                value={knapsackRaw}
                onChange={(e) => setKnapsackRaw(e.target.value)}
                className="w-full sm:w-1/2 min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              />
              {getFieldError('knapsackLitres') && (
                <p role="alert" className="text-base font-bold text-[#991B1B]">
                  {getFieldError('knapsackLitres')}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-[18px] font-bold text-[#17201A]">{t.mixSprayModeLabel}</p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSprayVolumeMode('l_per_hectare')}
                  className={`min-h-[48px] rounded-xl border-2 px-3 text-base font-bold cursor-pointer ${
                    sprayVolumeMode === 'l_per_hectare'
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#C9D2C5] bg-white text-[#17201A]'
                  }`}
                >
                  {t.mixModeLitresHa}
                </button>
                <button
                  type="button"
                  onClick={() => setSprayVolumeMode('tanks_per_plot')}
                  className={`min-h-[48px] rounded-xl border-2 px-3 text-base font-bold cursor-pointer ${
                    sprayVolumeMode === 'tanks_per_plot'
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#C9D2C5] bg-white text-[#17201A]'
                  }`}
                >
                  {t.mixModeTanksPlot}
                </button>
              </div>
            </div>

            {sprayVolumeMode === 'l_per_hectare' ? (
              <div className="space-y-1.5">
                <label htmlFor="mix-spray-lha" className="block text-[18px] font-bold text-[#17201A]">
                  {t.mixSprayLHaLabel}
                </label>
                <input
                  id="mix-spray-lha"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={sprayLHaRaw}
                  onChange={(e) => setSprayLHaRaw(e.target.value)}
                  className="w-full sm:w-1/2 min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
                {getFieldError('sprayLitresPerHectare') && (
                  <p role="alert" className="text-base font-bold text-[#991B1B]">
                    {getFieldError('sprayLitresPerHectare')}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-1.5">
                <label htmlFor="mix-tanks-plot" className="block text-[18px] font-bold text-[#17201A]">
                  {t.mixTanksPlotLabel}
                </label>
                <input
                  id="mix-tanks-plot"
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={tanksPlotRaw}
                  onChange={(e) => setTanksPlotRaw(e.target.value)}
                  className="w-full sm:w-1/2 min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
                {getFieldError('tanksPerPlot') && (
                  <p role="alert" className="text-base font-bold text-[#991B1B]">
                    {getFieldError('tanksPerPlot')}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Optional Shop Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#ECEFE9]">
          <div className="space-y-1.5">
            <label htmlFor="mix-price-input" className="block text-[18px] font-bold text-[#17201A]">
              {t.mixShopPriceLabel}
            </label>
            <input
              id="mix-price-input"
              type="number"
              step="any"
              inputMode="decimal"
              value={shopPriceRaw}
              onChange={(e) => setShopPriceRaw(e.target.value)}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
            <p className="text-sm text-[#4C5950]">{t.mixOptionalPriceHint}</p>
            {getFieldError('shopPriceNaira') && (
              <p role="alert" className="text-base font-bold text-[#991B1B]">
                {getFieldError('shopPriceNaira')}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mix-pack-input" className="block text-[18px] font-bold text-[#17201A]">
              {category === 'fertilizer' ? t.mixShopPackFertLabel : t.mixShopPackSprayLabel}
            </label>
            <input
              id="mix-pack-input"
              type="number"
              step="any"
              inputMode="decimal"
              value={shopPackRaw}
              onChange={(e) => setShopPackRaw(e.target.value)}
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            />
            {getFieldError('shopPackSize') && (
              <p role="alert" className="text-base font-bold text-[#991B1B]">
                {getFieldError('shopPackSize')}
              </p>
            )}
          </div>
        </div>

        {/* Optional Pre-harvest waiting period (days from label) */}
        <div className="space-y-1.5">
          <label htmlFor="mix-waiting-days" className="block text-[18px] font-bold text-[#17201A]">
            {t.mixWaitingDaysLabel}
          </label>
          <input
            id="mix-waiting-days"
            type="number"
            step="1"
            inputMode="numeric"
            value={waitingDaysRaw}
            onChange={(e) => setWaitingDaysRaw(e.target.value)}
            className="w-full sm:w-1/2 min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
          />
          <p className="text-sm text-[#4C5950]">{t.mixWaitingDaysHint}</p>
          {getFieldError('waitingPeriodDays') && (
            <p role="alert" className="text-base font-bold text-[#991B1B]">
              {getFieldError('waitingPeriodDays')}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full min-h-[60px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
        >
          <Calculator className="h-6 w-6 shrink-0 text-[#A3E635]" aria-hidden="true" />
          <span>{t.mixCalculateBtn}</span>
        </button>
      </form>

      {/* Output Section */}
      {result && (
        <div className="space-y-5">
          {/* Friendly warning for unusually large values */}
          {result.unusuallyLarge && (
            <section
              role="alert"
              className="rounded-3xl bg-[#FEF3E2] border-2 border-[#D97706] p-5 flex items-start gap-3"
            >
              <AlertTriangle className="h-6 w-6 text-[#92400E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-display text-[20px] font-bold text-[#78350F]">
                  {t.mixLargeWarnTitle}
                </h3>
                <p className="text-[18px] text-[#78350F] leading-snug">
                  {t.mixLargeWarnBody}
                </p>
              </div>
            </section>
          )}

          {/* Main Result Card */}
          <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <SectionHeading title={t.mixResultTitle} />
              <span className="text-base font-bold text-[#4D7C0F]">{result.productName}</span>
            </div>

            {result.category === 'fertilizer' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="rounded-2xl bg-[#F5F6F4] p-4 space-y-1">
                  <p className="text-base font-medium text-[#4C5950]">{t.mixAmountPerPlant}</p>
                  <p className="font-display text-[26px] font-black text-[#17201A] tabular-nums">
                    {formatNum(result.amountPerPlantG ?? 0, 1)} g
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F5F6F4] p-4 space-y-1">
                  <p className="text-base font-medium text-[#4C5950]">{t.mixAmountPerHa}</p>
                  <p className="font-display text-[26px] font-black text-[#17201A] tabular-nums">
                    {formatNum(result.amountPerHectareKg ?? 0, 1)} kg
                  </p>
                </div>
                <div className="rounded-2xl bg-[#E8F1EC] border border-[#B6D4C2] p-4 space-y-1">
                  <p className="text-base font-bold text-[#14532D]">{t.mixTotalForFarm}</p>
                  <p className="font-display text-[26px] font-black text-[#14532D] tabular-nums">
                    {formatNum(result.totalKg ?? 0, 2)} kg
                  </p>
                  <p className="text-sm text-[#14532D] tabular-nums">
                    {formatNum(result.totalGrams ?? 0, 0)} g · {formatNum(result.bags50kg ?? 0, 2)} × {t.mixBags50kg}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-[#E8F1EC] border border-[#B6D4C2] p-4 space-y-1">
                  <p className="text-base font-bold text-[#14532D]">{t.mixProductPerTank}</p>
                  <p className="font-display text-[26px] font-black text-[#14532D] tabular-nums">
                    {formatNum(result.productPerTank ?? 0, 1)} {result.productUnit ?? 'ml'}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F5F6F4] p-4 space-y-1">
                  <p className="text-base font-medium text-[#4C5950]">{t.mixTanksNeeded}</p>
                  <p className="font-display text-[26px] font-black text-[#17201A] tabular-nums">
                    {formatNum(result.tanksNeeded ?? 0, 2)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F5F6F4] p-4 space-y-1">
                  <p className="text-base font-medium text-[#4C5950]">{t.mixTotalSprayVol}</p>
                  <p className="font-display text-[26px] font-black text-[#17201A] tabular-nums">
                    {formatNum(result.totalSprayVolumeL ?? 0, 1)} L
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-1">
                  <p className="text-base font-bold text-[#4D7C0F]">{t.mixTotalProduct}</p>
                  <p className="font-display text-[26px] font-black text-[#17201A] tabular-nums">
                    {formatNum(result.totalProductAmount ?? 0, 1)} {result.productUnit ?? 'ml'}
                  </p>
                </div>
              </div>
            )}

            {/* Farmer-friendly local measuring guides */}
            <div className="rounded-2xl bg-[#F5F6F4] p-4 space-y-2">
              <p className="text-[18px] font-bold text-[#17201A]">{t.mixLocalMeasuresTitle}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-[18px] text-[#17201A] tabular-nums">
                <span>
                  {t.mixBottleCapLabel}: <strong>{formatNum(result.bottleCaps, 1)}</strong>
                </span>
                <span>
                  {t.mixMilkTinLabel}: <strong>{formatNum(result.milkTins, 1)}</strong>
                </span>
              </div>
              <p className="text-base font-bold text-[#92400E]">{t.mixProperMeasureNote}</p>
            </div>

            {/* Cost estimate / exact cost */}
            {(result.exactCostNaira !== undefined ||
              (result.estimatedCostMin !== undefined && result.estimatedCostMax !== undefined)) && (
              <div className="pt-3 border-t border-[#ECEFE9]">
                {result.exactCostNaira !== undefined ? (
                  <p className="text-[18px] text-[#17201A]">
                    <span className="font-bold">{t.mixExactCostLabel}: </span>
                    <span className="font-display text-[22px] font-black text-[#14532D] tabular-nums">
                      {formatNaira(result.exactCostNaira)}
                    </span>
                  </p>
                ) : (
                  <p className="text-[18px] text-[#17201A]">
                    <span className="font-bold">{t.mixEstCostLabel}: </span>
                    <span className="font-display text-[22px] font-black text-[#14532D] tabular-nums">
                      {formatNaira(result.estimatedCostMin!)} – {formatNaira(result.estimatedCostMax!)}
                    </span>{' '}
                    <span className="text-base text-[#4C5950]">({t.resCostEstimateNote})</span>
                  </p>
                )}
              </div>
            )}

            {/* Pre-harvest waiting period — ONLY shown when farmer typed days */}
            {result.safeHarvestDate && (
              <div className="rounded-2xl bg-[#FEF3E2] border border-[#F2D19A] p-4">
                <p className="text-[18px] font-bold text-[#78350F]">
                  {formatMessage(t.mixWaitHarvestLine, { date: result.safeHarvestDate })}
                </p>
              </div>
            )}

            {/* Show the working */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowWorking((v) => !v)}
                aria-expanded={showWorking}
                className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
              >
                {showWorking ? (
                  <>
                    <ChevronUp className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{t.mixHideWorkingBtn}</span>
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{t.mixShowWorkingBtn}</span>
                  </>
                )}
              </button>

              {showWorking && (
                <div className="mt-3 rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-2">
                  <p className="font-display text-[18px] font-bold text-[#17201A]">
                    {t.mixWorkingTitle}
                  </p>
                  <ol className="list-decimal pl-6 space-y-1.5 text-[18px] text-[#17201A] tabular-nums">
                    {result.workingLines.map((line, i) => (
                      <li key={`${i}-${line.slice(0, 12)}`}>{line}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>

          {/* Safety card on every result */}
          <section className="rounded-3xl bg-[#FEF3E2]/60 border-2 border-[#D97706] p-5 sm:p-6 space-y-2">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-6 w-6 text-[#92400E] shrink-0" aria-hidden="true" />
              <h2 className="font-display text-[22px] font-black text-[#78350F]">
                {t.resSafetyTitle}
              </h2>
            </div>
            <p className="text-[18px] text-[#78350F] leading-relaxed">
              {t.footerSafetyNote}
            </p>
          </section>

          {speechNotice && (
            <p role="status" className="text-[18px] text-[#4C5950]">
              {speechNotice}
            </p>
          )}
          {savedNotice && (
            <p
              role="status"
              className="rounded-2xl bg-[#E8F1EC] border border-[#B6D4C2] px-4 py-3 text-[18px] font-bold text-[#14532D]"
            >
              {savedNotice}
            </p>
          )}

          {/* Action buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={handleSaveCalculation}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookmarkCheck className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.mixSaveCalcBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-pressed={speaking}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {speaking ? (
                <>
                  <Square className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                  <span>{t.btnStopListening}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.btnListen}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setResult(null);
                setSavedNotice('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.mixCalculateAgainBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
