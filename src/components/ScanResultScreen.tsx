import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  BookmarkPlus,
  Bug,
  CalendarClock,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  FlaskConical,
  HelpCircle,
  Leaf,
  Pause,
  Play,
  RotateCcw,
  Share2,
  ShieldAlert,
  Sprout,
  ThumbsDown,
  ThumbsUp,
  Volume2,
  Wrench,
  XCircle,
} from 'lucide-react';
import type { Language } from '../lib/constants';
import type {
  ApplyMethod,
  RemedyType,
  ScanAnalysisResult,
  ScanRemedy,
} from '../lib/scanConfig';
import {
  getScanPhotoFromDb,
  getStoredScanById,
  recordRecoveryOutcome,
  saveScanFeedback,
  setRescanTargetScanId,
  updateStoredScan,
  type RecoveryOutcome,
  type RescanInfo,
  type ScanFeedback,
  type TreatedInfo,
} from '../lib/scanStorage';
import { getCodexEntryText, searchCodex } from '../lib/codex';
import { CODEX_UI } from '../lib/codexTranslations';
import type { Translations } from '../lib/i18n';

export interface AttachedScanPayload {
  scanId?: string;
  crop: string;
  growthStage?: string;
  problem: string;
  problemType: ScanAnalysisResult['problem_type'];
  sector: string;
  date: string;
  remedies: ScanRemedy[];
  isDemo: boolean;
}

interface ScanResultScreenProps {
  t: Translations;
  language: Language;
  userId: string;
  scanId?: string;
  photoUrl: string;
  sector: string;
  date: string;
  result: ScanAnalysisResult;
  isDemo: boolean;
  initialTreated?: TreatedInfo;
  initialRescan?: RescanInfo;
  initialFeedback?: ScanFeedback;
  initialRecoveryOutcome?: RecoveryOutcome;
  linkedFromScanId?: string;
  onScanAnother: () => void;
  onBackToHome: () => void;
  onOpenMixWithResult: (payload: AttachedScanPayload) => void;
  onOpenCropRecordWithResult: (payload: AttachedScanPayload) => void;
  onOpenCodexEntry?: (entryId: string) => void;
  onRecordUpdated?: () => void;
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

type SpeechState = 'idle' | 'playing' | 'paused';

function SectionHeading({ id, title }: { id?: string; title: string }) {
  return (
    <div>
      <h2
        id={id}
        className="font-display text-[22px] sm:text-[24px] font-black tracking-tight text-[#17201A] leading-tight"
      >
        {title}
      </h2>
      <div className="mt-1.5 h-1 w-12 rounded-full bg-[#84CC16]" aria-hidden="true" />
    </div>
  );
}

export function ScanResultScreen({
  t,
  language,
  userId,
  scanId,
  photoUrl,
  sector,
  date,
  result,
  isDemo,
  initialTreated,
  initialRescan,
  initialFeedback,
  initialRecoveryOutcome,
  linkedFromScanId,
  onScanAnother,
  onBackToHome,
  onOpenMixWithResult,
  onOpenCropRecordWithResult,
  onOpenCodexEntry,
  onRecordUpdated,
}: ScanResultScreenProps) {
  const [speechState, setSpeechState] = useState<SpeechState>('idle');
  const [speechNotice, setSpeechNotice] = useState('');

  // Saved metadata state
  const [treated, setTreated] = useState<TreatedInfo | undefined>(initialTreated);
  const [rescan, setRescan] = useState<RescanInfo | undefined>(initialRescan);
  const [feedback, setFeedback] = useState<ScanFeedback | undefined>(initialFeedback);
  const [recoveryOutcome, setRecoveryOutcome] = useState<RecoveryOutcome | undefined>(
    initialRecoveryOutcome,
  );
  const [beforeInfo, setBeforeInfo] = useState<{
    photoUrl: string;
    date: string;
    problem: string;
  } | null>(null);

  // Inline forms state
  const [showNoForm, setShowNoForm] = useState(false);
  const [feedbackReason, setFeedbackReason] = useState<
    'wrong_crop' | 'wrong_problem' | 'unsafe_advice' | 'other'
  >('wrong_problem');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [feedbackStatusMsg, setFeedbackStatusMsg] = useState('');
  const [translationReported, setTranslationReported] = useState(
    Boolean(initialFeedback?.badTranslation),
  );

  const [showRescanForm, setShowRescanForm] = useState(false);
  const [rescanDate, setRescanDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().slice(0, 10);
  });
  const [showTreatedForm, setShowTreatedForm] = useState(false);
  const [treatedDate, setTreatedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [treatedProduct, setTreatedProduct] = useState(
    () => initialTreated?.product || result.remedies?.[0]?.active_ingredient || '',
  );
  const [treatedAmount, setTreatedAmount] = useState(() => initialTreated?.amount || '');
  const [treatedNotes, setTreatedNotes] = useState(() => initialTreated?.notes || '');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    setTreated(initialTreated);
    setRescan(initialRescan);
    setFeedback(initialFeedback);
    setRecoveryOutcome(initialRecoveryOutcome);
    setTranslationReported(Boolean(initialFeedback?.badTranslation));
  }, [initialTreated, initialRescan, initialFeedback, initialRecoveryOutcome, scanId]);

  useEffect(() => {
    if (!linkedFromScanId) {
      setBeforeInfo(null);
      return;
    }
    const parent = getStoredScanById(userId, linkedFromScanId);
    if (!parent) {
      setBeforeInfo(null);
      return;
    }
    setBeforeInfo({
      photoUrl: parent.photoUrl || '',
      date: parent.date,
      problem: parent.problem,
    });
    let active = true;
    void getScanPhotoFromDb(linkedFromScanId).then((fullPhoto) => {
      if (active && fullPhoto) {
        setBeforeInfo({
          photoUrl: fullPhoto,
          date: parent.date,
          problem: parent.problem,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [userId, linkedFromScanId]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const isUnclear = result.problem_type === 'unclear';
  const isHealthy = result.problem_type === 'healthy';
  const isCheck =
    !isUnclear &&
    !isHealthy &&
    (result.problem_type === 'nutrient deficiency' ||
      result.problem_type === 'water stress' ||
      result.confidence === 'low');

  const remedies =
    isHealthy || isUnclear || !Array.isArray(result.remedies) ? [] : result.remedies;

  const missingDetails = Boolean(
    result.hasMissingDetails ||
      !result.problem_name?.trim() ||
      (!isUnclear && !result.confidence_reason?.trim()) ||
      (!isUnclear && (!Array.isArray(result.what_to_do) || result.what_to_do.length === 0)),
  );

  const statusMeta = isUnclear
    ? {
        label: t.resultStatusUnclear,
        Icon: HelpCircle,
        classes: 'bg-[#ECEFE9] text-[#3F4A42] border-[#C9D2C5]',
      }
    : isHealthy
      ? {
          label: t.resultStatusHealthy,
          Icon: CheckCircle2,
          classes: 'bg-[#E8F1EC] text-[#14532D] border-[#B6D4C2]',
        }
      : isCheck
        ? {
            label: t.resultStatusCheck,
            Icon: AlertTriangle,
            classes: 'bg-[#FEF3E2] text-[#92400E] border-[#F2D19A]',
          }
        : {
            label: t.resultStatusProblem,
            Icon: XCircle,
            classes: 'bg-[#FEE2E2] text-[#991B1B] border-[#F5B5B5]',
          };

  const confidenceWord =
    result.confidence === 'high'
      ? t.confidenceHigh
      : result.confidence === 'medium'
        ? t.confidenceMedium
        : t.confidenceLow;

  const confidenceWidth =
    result.confidence === 'high'
      ? '100%'
      : result.confidence === 'medium'
        ? '66%'
        : '33%';

  const confidenceBarColor =
    result.confidence === 'high'
      ? 'bg-[#14532D]'
      : result.confidence === 'medium'
        ? 'bg-[#B45309]'
        : 'bg-[#991B1B]';

  const getRemedyTypeMeta = (type: RemedyType) => {
    switch (type) {
      case 'fertilizer':
        return { label: t.remedyTypeFertilizer, Icon: Sprout };
      case 'fungicide':
        return { label: t.remedyTypeFungicide, Icon: FlaskConical };
      case 'insecticide':
        return { label: t.remedyTypeInsecticide, Icon: Bug };
      case 'organic':
        return { label: t.remedyTypeOrganic, Icon: Leaf };
      case 'cultural practice':
      default:
        return { label: t.remedyTypeCultural, Icon: Wrench };
    }
  };

  const getApplyMethodLabel = (method: ApplyMethod): string => {
    switch (method) {
      case 'broadcast':
        return t.applyBroadcast;
      case 'side-dress':
        return t.applySideDress;
      case 'ring':
        return t.applyRing;
      case 'foliar':
        return t.applyFoliar;
      case 'spray':
        return t.applySpray;
      case 'other':
      default:
        return t.applyOther;
    }
  };

  const attachedPayload: AttachedScanPayload = {
    scanId,
    crop: result.crop_identified || 'Crop',
    growthStage: result.growth_stage,
    problem: result.problem_name || result.problem_type,
    problemType: result.problem_type,
    sector,
    date,
    remedies,
    isDemo,
  };

  // Build speech text: speaks safety warning BEFORE any amount range!
  const buildSpeechText = (): string => {
    if (isUnclear) {
      return [
        t.resultUnclearTitle,
        t.resUnclearTipDaylight,
        t.resUnclearTipOneLeaf,
        t.resUnclearTipNoShadow,
        t.resUnclearTipSteady,
      ].join('. ');
    }

    if (isHealthy) {
      return [
        t.resHealthyTitle,
        t.resHealthyBody,
        result.crop_identified,
        ...(result.what_to_do || []),
        result.general_advice || '',
      ]
        .filter(Boolean)
        .join('. ');
    }

    const parts: string[] = [
      result.crop_identified,
      result.problem_name,
      `${t.resHowSureTitle}: ${confidenceWord}. ${result.confidence_reason}`,
      // Safety warning strictly BEFORE any dose/amount range
      `${t.resSpeechSafetyPrefix} ${t.footerSafetyNote} ${t.resSafetyWaitingPeriod}`,
    ];

    if (result.what_to_do?.length) {
      parts.push(`${t.resultWhatToDo}: ${result.what_to_do.join('. ')}`);
    }

    if (remedies.length > 0) {
      const remedySummaries = remedies.map((rem) => {
        const typeLabel = getRemedyTypeMeta(rem.type).label;
        const pieces = [
          `${typeLabel}: ${rem.active_ingredient}`,
          rem.typical_dose_range
            ? `${t.resSpeechAmountPrefix} ${rem.typical_dose_range}. ${t.resCheckLabelExact}`
            : '',
          rem.nafdac_uncertain ? t.resNafdacConfirm : '',
        ].filter(Boolean);
        return pieces.join('. ');
      });
      parts.push(remedySummaries.join('. '));
    }

    return parts.filter(Boolean).join('. ');
  };

  const startSpeaking = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice(t.speechNotSupported);
      return;
    }
    setSpeechNotice('');
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(buildSpeechText());
    utterance.lang = SPEECH_LANG_MAP[language] || 'en-NG';
    utterance.rate = 0.85; // slow and clear for farmers
    utterance.onend = () => setSpeechState('idle');
    utterance.onerror = () => setSpeechState('idle');
    setSpeechState('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handlePauseResume = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speechState === 'playing') {
      window.speechSynthesis.pause();
      setSpeechState('paused');
    } else if (speechState === 'paused') {
      window.speechSynthesis.resume();
      setSpeechState('playing');
    }
  };

  const handleHelpfulYes = () => {
    const entry: ScanFeedback = {
      helpful: true,
      badTranslation: translationReported,
      language,
      createdAt: new Date().toISOString(),
    };
    saveScanFeedback(userId, scanId, entry);
    setFeedback(entry);
    setShowNoForm(false);
    setFeedbackStatusMsg(t.resHelpfulThanks);
    onRecordUpdated?.();
  };

  const handleSubmitNoFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: ScanFeedback = {
      helpful: false,
      reason: feedbackReason,
      details: feedbackNote.trim(),
      badTranslation: translationReported,
      language,
      createdAt: new Date().toISOString(),
    };
    saveScanFeedback(userId, scanId, entry);
    setFeedback(entry);
    setShowNoForm(false);
    setFeedbackStatusMsg(t.resFeedbackSaved);
    onRecordUpdated?.();
  };

  const handleReportBadTranslation = () => {
    const entry: ScanFeedback = {
      helpful: feedback?.helpful ?? false,
      reason: feedback?.reason,
      details: feedback?.details,
      badTranslation: true,
      language,
      createdAt: new Date().toISOString(),
    };
    saveScanFeedback(userId, scanId, entry);
    setTranslationReported(true);
    setFeedback(entry);
    setFeedbackStatusMsg(t.resTranslationReported);
    onRecordUpdated?.();
  };

  const handleSaveRescanReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescanDate) return;
    const info: RescanInfo = { reminderDate: rescanDate };
    setRescan(info);
    if (scanId) {
      updateStoredScan(userId, scanId, { rescan: info });
      setRescanTargetScanId(userId, scanId);
    } else {
      setRescanTargetScanId(userId, `demo_${Date.now()}`);
    }
    setShowRescanForm(false);
    setActionMessage(t.resRescanSaved);
    onRecordUpdated?.();
  };

  const handleSaveTreated = (e: React.FormEvent) => {
    e.preventDefault();
    const info: TreatedInfo = {
      date: treatedDate,
      product: treatedProduct.trim() || undefined,
      amount: treatedAmount.trim() || undefined,
      notes: treatedNotes.trim(),
    };
    setTreated(info);
    if (scanId) {
      updateStoredScan(userId, scanId, { treated: info });
    }
    setShowTreatedForm(false);
    setActionMessage(t.resTreatedSaved);
    onRecordUpdated?.();
  };

  const handleSetRecoveryOutcome = (outcome: RecoveryOutcome) => {
    setRecoveryOutcome(outcome);
    if (scanId) {
      recordRecoveryOutcome(userId, scanId, outcome, linkedFromScanId);
    }
    setActionMessage(t.histOutcomeSaved);
    onRecordUpdated?.();
  };

  const handleShareSummary = async () => {
    const lines = [
      `BEE — ${result.crop_identified || ''} (${sector})`,
      `${result.problem_name || result.problem_type} [${statusMeta.label}]`,
      `${t.resDateLabel}: ${date}`,
      result.confidence_reason ? `${t.resHowSureTitle}: ${confidenceWord}` : '',
      result.what_to_do?.length
        ? `${t.resultWhatToDo}: ${result.what_to_do.slice(0, 3).join(' | ')}`
        : '',
      remedies.length
        ? `${t.resTreatmentTitle}: ${remedies
            .map((r) => `${r.active_ingredient} (${r.typical_dose_range})`)
            .join('; ')}`
        : '',
      t.footerSafetyNote,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title: `BEE: ${result.problem_name || result.crop_identified}`,
          text: lines,
        });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(lines);
        setActionMessage(t.resShareCopied);
        return;
      }
      setActionMessage(t.resShareFailed);
    } catch {
      // User cancelled share dialog — do not show an error
    }
  };

  const StatusIcon = statusMeta.Icon;
  const hasOtherCauses =
    result.confidence === 'low' &&
    Array.isArray(result.other_possible_causes) &&
    result.other_possible_causes.length > 0;

  return (
    <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6 pb-8">
      {/* Top Bar: Back + Listen / Pause / Replay */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-2 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {speechState === 'idle' ? (
            <button
              type="button"
              onClick={startSpeaking}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
            >
              <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.btnListen}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handlePauseResume}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                {speechState === 'playing' ? (
                  <>
                    <Pause className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{t.btnPauseListening}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{t.btnResumeListening}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={startSpeaking}
                aria-label={t.btnReplayListening}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#C9D2C5] bg-white px-3.5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.btnReplayListening}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {speechNotice && (
        <p role="status" className="text-[18px] text-[#4C5950]">
          {speechNotice}
        </p>
      )}

      {/* Partial/missing AI data alert */}
      {missingDetails && !isUnclear && (
        <div
          role="status"
          className="rounded-2xl border-2 border-[#D97706] bg-[#FEF3E2] px-5 py-3.5 flex items-center gap-3 text-[18px] font-bold text-[#78350F]"
        >
          <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.resMissingDetails}</span>
        </div>
      )}

      {/* 1. TOP CARD (thumbnail — no large banner or hero photo) */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={result.crop_identified || t.scanCropLabel}
              referrerPolicy="no-referrer"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-center border border-[#E2E7DF] shrink-0"
            />
          ) : (
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#ECEFE9] border border-[#E2E7DF] flex items-center justify-center shrink-0">
              <Leaf className="h-10 w-10 text-[#4D7C0F]" aria-hidden="true" />
            </div>
          )}

          <div className="flex-1 min-w-0 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-base font-bold ${statusMeta.classes}`}
              >
                <StatusIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </span>
              {isDemo && (
                <span className="inline-flex items-center rounded-xl bg-[#17201A] px-3 py-1 text-sm font-black text-[#A3E635]">
                  {t.demoSampleLabel}
                </span>
              )}
              {treated && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-[#E8F1EC] px-3 py-1 text-sm font-bold text-[#14532D]">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.resTreatedBadge} · {treated.date}
                  </span>
                </span>
              )}
              {rescan && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-[#F0F9E4] px-3 py-1 text-sm font-bold text-[#4D7C0F]">
                  <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.resRescanBadge}: {rescan.reminderDate}
                  </span>
                </span>
              )}
            </div>

            <div>
              {(result.crop_identified || result.growth_stage) && (
                <p className="text-[18px] font-medium text-[#4C5950]">
                  {result.crop_identified}
                  {result.growth_stage ? ` · ${result.growth_stage}` : ''}
                </p>
              )}
              <h1 className="font-display text-[28px] sm:text-[34px] font-black tracking-tight text-[#17201A] leading-tight break-words">
                {result.problem_name || result.problem_type}
              </h1>
            </div>

            <p className="text-base text-[#4C5950] tabular-nums">
              {date}
              {sector ? ` · ${t.resultSectorLabel} ${sector}` : ''}
              {linkedFromScanId ? ` · ${t.resLinkedFromLabel}` : ''}
            </p>
          </div>
        </div>
      </section>

      {/* BEFORE AND AFTER card when this scan is a linked rescan */}
      {beforeInfo && (
        <section className="rounded-3xl bg-[#F0F9E4] border border-[#D9EDB8] p-5 sm:p-6 space-y-4">
          <SectionHeading title={t.histBeforeAfterTitle} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1.5">
              {beforeInfo.photoUrl ? (
                <img
                  src={beforeInfo.photoUrl}
                  alt={t.histBeforeLabel}
                  referrerPolicy="no-referrer"
                  className="w-full h-32 sm:h-44 rounded-2xl object-cover border border-[#D9EDB8]"
                />
              ) : (
                <div className="w-full h-32 sm:h-44 rounded-2xl bg-white flex items-center justify-center border border-[#D9EDB8]">
                  <Leaf className="h-8 w-8 text-[#4D7C0F]" aria-hidden="true" />
                </div>
              )}
              <p className="text-base font-bold text-[#17201A]">
                {t.histBeforeLabel} · {beforeInfo.date}
              </p>
              <p className="text-sm text-[#4C5950]">{beforeInfo.problem}</p>
            </div>
            <div className="space-y-1.5">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={t.histAfterLabel}
                  referrerPolicy="no-referrer"
                  className="w-full h-32 sm:h-44 rounded-2xl object-cover border border-[#D9EDB8]"
                />
              ) : (
                <div className="w-full h-32 sm:h-44 rounded-2xl bg-white flex items-center justify-center border border-[#D9EDB8]">
                  <Leaf className="h-8 w-8 text-[#4D7C0F]" aria-hidden="true" />
                </div>
              )}
              <p className="text-base font-bold text-[#17201A]">
                {t.histAfterLabel} · {date}
              </p>
              <p className="text-sm text-[#4C5950]">{result.problem_name || result.problem_type}</p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-[18px] font-bold text-[#17201A]">{t.histChooseOutcome}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'recovered', label: t.histStatusRecovered },
                  { id: 'improving', label: t.histStatusImproving },
                  { id: 'not_improving', label: t.histStatusNotImproving },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={recoveryOutcome === opt.id}
                  onClick={() => handleSetRecoveryOutcome(opt.id)}
                  className={`min-h-[52px] rounded-xl border-2 px-4 text-base font-bold cursor-pointer transition-colors ${
                    recoveryOutcome === opt.id
                      ? 'border-[#14532D] bg-[#14532D] text-white'
                      : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* UNCLEAR PHOTO FLOW (no treatment cards) */}
      {isUnclear ? (
        <div className="space-y-5">
          <section className="rounded-3xl bg-white border border-[#E2E7DF] p-6 space-y-3">
            <SectionHeading title={t.resultUnclearTitle} />
            <p className="text-[18px] text-[#4C5950] leading-relaxed">
              {t.resultUnclearBody}
            </p>
          </section>

          <section className="rounded-3xl bg-white border border-[#E2E7DF] p-6 space-y-4">
            <SectionHeading title={t.tipsTitle} />
            <ul className="space-y-3">
              {[
                t.resUnclearTipDaylight,
                t.resUnclearTipOneLeaf,
                t.resUnclearTipNoShadow,
                t.resUnclearTipSteady,
              ].map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-[18px] text-[#17201A]">
                  <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D] text-[#A3E635] shrink-0">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onScanAnother}
              className="flex-1 min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.btnTryAgain}</span>
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-6 text-[20px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
            >
              {t.backToHome}
            </button>
          </div>
        </div>
      ) : isHealthy ? (
        /* HEALTHY RESULT FLOW (no treatment cards) */
        <div className="space-y-5">
          <section className="rounded-3xl bg-[#E8F1EC] border border-[#B6D4C2] p-6 space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-[#14532D] shrink-0" aria-hidden="true" />
              <h2 className="font-display text-[26px] sm:text-[28px] font-black text-[#14532D] leading-tight">
                {t.resHealthyTitle}
              </h2>
            </div>
            <p className="text-[18px] text-[#17201A] leading-relaxed">
              {t.resHealthyBody}
            </p>
          </section>

          {(result.what_to_do?.length > 0 || result.general_advice) && (
            <section className="rounded-3xl bg-white border border-[#E2E7DF] p-6 space-y-4">
              <SectionHeading title={t.resPreventionTipsTitle} />
              {result.what_to_do?.length > 0 && (
                <ul className="space-y-3">
                  {result.what_to_do.map((step, idx) => (
                    <li
                      key={`${step}-${idx}`}
                      className="flex items-start gap-3 text-[18px] text-[#17201A] leading-relaxed"
                    >
                      <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D] text-[#A3E635] shrink-0">
                        <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}
              {result.general_advice && (
                <p className="text-[18px] text-[#4C5950] leading-relaxed pt-1">
                  {result.general_advice}
                </p>
              )}
            </section>
          )}

          {/* Feedback card (helpful / bad translation) */}
          <FeedbackCard
            t={t}
            language={language}
            feedback={feedback}
            showNoForm={showNoForm}
            feedbackReason={feedbackReason}
            feedbackNote={feedbackNote}
            feedbackStatusMsg={feedbackStatusMsg}
            translationReported={translationReported}
            onYes={handleHelpfulYes}
            onToggleNo={() => setShowNoForm((v) => !v)}
            onReasonChange={setFeedbackReason}
            onNoteChange={setFeedbackNote}
            onSubmitNo={handleSubmitNoFeedback}
            onReportTranslation={handleReportBadTranslation}
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onScanAnother}
              className="flex-1 min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.btnScanAnother}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenCropRecordWithResult(attachedPayload)}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookmarkPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.resSaveCropRecordBtn}</span>
            </button>
            <button
              type="button"
              onClick={onBackToHome}
              className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
            >
              {t.backToHome}
            </button>
          </div>
        </div>
      ) : (
        /* FULL DIAGNOSIS RESULT CARDS (exact order 2..9) */
        <div className="space-y-5 sm:space-y-6">
          {/* 2 & 3 side-by-side on large screens, stacked on phones */}
          {(result.confidence_reason ||
            hasOtherCauses ||
            result.visible_symptoms?.length > 0 ||
            result.likely_cause) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* 2. HOW SURE IS BEE */}
              {(result.confidence_reason || hasOtherCauses) && (
                <section
                  aria-labelledby="how-sure-heading"
                  className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4"
                >
                  <SectionHeading id="how-sure-heading" title={t.resHowSureTitle} />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[22px] font-black text-[#17201A]">
                        {confidenceWord}
                      </span>
                      <span className="sr-only">
                        {t.resHowSureTitle}: {confidenceWord}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#ECEFE9] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${confidenceBarColor}`}
                        style={{ width: confidenceWidth }}
                      />
                    </div>
                  </div>

                  {result.confidence_reason && (
                    <p className="text-[18px] text-[#4C5950] leading-relaxed">
                      {result.confidence_reason}
                    </p>
                  )}

                  {result.confidence === 'low' && (
                    <div className="rounded-2xl bg-[#FEF3E2] border border-[#F2D19A] p-4 space-y-2">
                      {hasOtherCauses && (
                        <>
                          <p className="text-[18px] font-bold text-[#78350F]">
                            {t.resOtherCausesTitle}
                          </p>
                          <ul className="list-disc pl-6 space-y-1 text-[18px] text-[#78350F]">
                            {result.other_possible_causes!.slice(0, 3).map((cause, idx) => (
                              <li key={`${cause}-${idx}`}>{cause}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      <p className="text-[18px] font-bold text-[#78350F]">
                        {t.resSoilTestNote}
                      </p>
                    </div>
                  )}
                </section>
              )}

              {/* 3. WHAT I SEE */}
              {(result.visible_symptoms?.length > 0 || result.likely_cause) && (
                <section
                  aria-labelledby="what-i-see-heading"
                  className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4"
                >
                  <SectionHeading id="what-i-see-heading" title={t.resultWhatISee} />

                  {result.visible_symptoms?.length > 0 && (
                    <ul className="list-disc pl-6 space-y-2 text-[18px] text-[#17201A] leading-relaxed">
                      {result.visible_symptoms.map((sym, idx) => (
                        <li key={`${sym}-${idx}`}>{sym}</li>
                      ))}
                    </ul>
                  )}

                  {result.likely_cause && (
                    <div className="pt-3 border-t border-[#ECEFE9] space-y-1">
                      <p className="text-base font-bold text-[#4C5950]">
                        {t.resultLikelyCause}
                      </p>
                      <p className="text-[18px] text-[#17201A] leading-relaxed">
                        {result.likely_cause}
                      </p>
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* 4. WHAT TO DO */}
          {result.what_to_do?.length > 0 && (
            <section
              aria-labelledby="what-to-do-heading"
              className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4"
            >
              <SectionHeading id="what-to-do-heading" title={t.resultWhatToDo} />
              <ol className="space-y-3.5 text-[18px] text-[#17201A] leading-relaxed">
                {result.what_to_do.map((step, idx) => (
                  <li key={`${step}-${idx}`} className="flex items-start gap-3">
                    <span className="font-display flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D] text-[#A3E635] text-base font-black shrink-0 tabular-nums mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              {result.general_advice && (
                <div className="pt-3 border-t border-[#ECEFE9] space-y-1">
                  <p className="text-base font-bold text-[#4C5950]">
                    {t.resGeneralAdviceTitle}
                  </p>
                  <p className="text-[18px] text-[#17201A] leading-relaxed">
                    {result.general_advice}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* 5. TREATMENT (one card per remedy; hidden if empty) */}
          {remedies.length > 0 && (
            <section aria-labelledby="treatment-heading" className="space-y-4">
              <div className="px-1">
                <SectionHeading id="treatment-heading" title={t.resTreatmentTitle} />
              </div>

              <div className="space-y-4">
                {remedies.map((rem, idx) => {
                  const typeMeta = getRemedyTypeMeta(rem.type);
                  const TypeIcon = typeMeta.Icon;
                  return (
                    <article
                      key={`${rem.active_ingredient}-${idx}`}
                      className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#F0F9E4] flex items-center justify-center shrink-0">
                          <TypeIcon
                            className="h-6 w-6 text-[#4D7C0F]"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-bold text-[#4D7C0F]">
                            {typeMeta.label}
                          </p>
                          <h3 className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A] leading-snug">
                            {rem.active_ingredient}
                          </h3>
                        </div>
                      </div>

                      {rem.example_brands?.length > 0 && (
                        <p className="text-[18px] text-[#17201A] leading-relaxed">
                          <span className="font-bold">{t.resExampleProducts}: </span>
                          {rem.example_brands.join(', ')}
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {rem.how_to_apply && (
                          <div className="rounded-2xl bg-[#F5F6F4] p-3.5">
                            <p className="text-sm font-bold text-[#4C5950]">
                              {t.resHowToApply}
                            </p>
                            <p className="mt-0.5 text-[18px] font-medium text-[#17201A]">
                              {getApplyMethodLabel(rem.how_to_apply)}
                            </p>
                          </div>
                        )}
                        {rem.timing && (
                          <div className="rounded-2xl bg-[#F5F6F4] p-3.5">
                            <p className="text-sm font-bold text-[#4C5950]">
                              {t.resWhenToApply}
                            </p>
                            <p className="mt-0.5 text-[18px] font-medium text-[#17201A]">
                              {rem.timing}
                            </p>
                          </div>
                        )}
                      </div>

                      {rem.typical_dose_range && (
                        <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-1">
                          <p className="text-sm font-bold text-[#4D7C0F]">
                            {t.resTypicalAmount}
                          </p>
                          <p className="text-[18px] font-bold text-[#17201A] leading-snug">
                            {rem.typical_dose_range}
                          </p>
                          <p className="text-base text-[#17201A]">
                            {t.resCheckLabelExact}
                          </p>
                        </div>
                      )}

                      {rem.estimated_cost_naira && (
                        <p className="text-[18px] text-[#17201A] leading-relaxed">
                          <span className="font-bold">{t.resEstimatedCost}: </span>
                          {rem.estimated_cost_naira}{' '}
                          <span className="text-base text-[#4C5950]">
                            ({t.resCostEstimateNote})
                          </span>
                        </p>
                      )}

                      {rem.organic_alternative && (
                        <p className="text-[18px] text-[#17201A] leading-relaxed">
                          <span className="font-bold">{t.resOrganicOption}: </span>
                          {rem.organic_alternative}
                        </p>
                      )}

                      <p className="text-base text-[#4C5950] pt-1 border-t border-[#ECEFE9]">
                        {t.resWhereToGet}
                      </p>

                      {rem.nafdac_uncertain && (
                        <p className="text-base font-bold text-[#92400E] flex items-start gap-2">
                          <AlertTriangle
                            className="h-5 w-5 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{t.resNafdacConfirm}</span>
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 6. HOW MUCH SHOULD I USE */}
          <section>
            <button
              type="button"
              onClick={() => onOpenMixWithResult(attachedPayload)}
              className="w-full min-h-[60px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
            >
              <FlaskConical
                className="h-6 w-6 shrink-0 text-[#A3E635]"
                aria-hidden="true"
              />
              <span>{t.resHowMuchBtn}</span>
            </button>
          </section>

          {/* 6b. MATCHING CODEX GUIDE */}
          {onOpenCodexEntry &&
            result.problem_type !== 'healthy' &&
            result.problem_type !== 'unclear' &&
            (() => {
              const codexHit = searchCodex(
                `${result.problem_name} ${(result.visible_symptoms || []).join(' ')}`,
                result.crop_identified,
                { language, limit: 1 },
              )[0];
              if (!codexHit) return null;
              const loc = getCodexEntryText(codexHit, language);
              const codexUi = CODEX_UI[language];
              return (
                <section className="rounded-3xl bg-white border-2 border-[#C9D2C5] p-5 sm:p-6 space-y-3">
                  <div className="flex items-start gap-3">
                    <BookOpen
                      className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h2 className="font-display text-[20px] font-black text-[#14532D]">
                        {codexUi.scanCodexLinkTitle}
                      </h2>
                      <p className="text-[18px] font-bold text-[#17201A]">
                        {loc.name} · {codexUi.crops[codexHit.crop]}
                      </p>
                      <p className="text-[18px] text-[#4C5950] leading-snug">
                        {loc.symptomsShort}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCodexEntry(codexHit.id)}
                    className="w-full sm:w-auto min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-[#E8F1EC] px-6 text-[18px] font-bold text-[#14532D] hover:bg-[#D5E8DC] cursor-pointer"
                  >
                    {codexUi.scanCodexOpenBtn}
                  </button>
                </section>
              );
            })()}

          {/* 7. SAFETY CARD (amber outline, warning icon) */}
          <section
            aria-labelledby="safety-card-heading"
            className="rounded-3xl bg-[#FEF3E2]/60 border-2 border-[#D97706] p-5 sm:p-6 space-y-2.5"
          >
            <div className="flex items-center gap-2.5">
              <ShieldAlert
                className="h-6 w-6 text-[#92400E] shrink-0"
                aria-hidden="true"
              />
              <h2
                id="safety-card-heading"
                className="font-display text-[22px] font-black text-[#78350F]"
              >
                {t.resSafetyTitle}
              </h2>
            </div>
            <p className="text-[18px] text-[#78350F] leading-relaxed">
              {t.footerSafetyNote}
            </p>
            <p className="text-[18px] font-bold text-[#78350F] leading-relaxed">
              {t.resSafetyWaitingPeriod}
            </p>
          </section>

          {/* 8. WAS THIS HELPFUL */}
          <FeedbackCard
            t={t}
            language={language}
            feedback={feedback}
            showNoForm={showNoForm}
            feedbackReason={feedbackReason}
            feedbackNote={feedbackNote}
            feedbackStatusMsg={feedbackStatusMsg}
            translationReported={translationReported}
            onYes={handleHelpfulYes}
            onToggleNo={() => setShowNoForm((v) => !v)}
            onReasonChange={setFeedbackReason}
            onNoteChange={setFeedbackNote}
            onSubmitNo={handleSubmitNoFeedback}
            onReportTranslation={handleReportBadTranslation}
          />

          {/* 9. ACTIONS */}
          <section
            aria-labelledby="more-actions-heading"
            className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4"
          >
            <SectionHeading id="more-actions-heading" title={t.resActionsTitle} />

            {actionMessage && (
              <p
                role="status"
                className="rounded-2xl bg-[#E8F1EC] border border-[#B6D4C2] px-4 py-3 text-[18px] font-bold text-[#14532D]"
              >
                {actionMessage}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onScanAnother}
                className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                <span>{t.btnScanAnother}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowRescanForm((v) => !v);
                  setShowTreatedForm(false);
                }}
                className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <CalendarClock className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.resRescanBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowTreatedForm((v) => !v);
                  setShowRescanForm(false);
                }}
                className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <ClipboardCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.resMarkTreatedBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCropRecordWithResult(attachedPayload)}
                className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <BookmarkPlus className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.resSaveCropRecordBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleShareSummary()}
                className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Share2 className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.resShareBtn}</span>
              </button>

              <button
                type="button"
                onClick={onBackToHome}
                className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.backToHome}</span>
              </button>
            </div>

            {showRescanForm && (
              <form
                onSubmit={handleSaveRescanReminder}
                className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-3"
              >
                <p className="font-display text-[20px] font-bold text-[#17201A]">
                  {t.resRescanTitle}
                </p>
                <div className="space-y-1.5">
                  <label
                    htmlFor="rescan-date-input"
                    className="block text-[18px] font-bold text-[#17201A]"
                  >
                    {t.resRescanDateLabel}
                  </label>
                  <input
                    id="rescan-date-input"
                    type="date"
                    value={rescanDate}
                    onChange={(e) => setRescanDate(e.target.value)}
                    required
                    className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
                >
                  {t.resRescanSave}
                </button>
              </form>
            )}

            {showTreatedForm && (
              <form
                onSubmit={handleSaveTreated}
                className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-3"
              >
                <p className="font-display text-[20px] font-bold text-[#17201A]">
                  {t.resTreatedTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="treated-date-input"
                      className="block text-[18px] font-bold text-[#17201A]"
                    >
                      {t.resTreatedDateLabel}
                    </label>
                    <input
                      id="treated-date-input"
                      type="date"
                      value={treatedDate}
                      onChange={(e) => setTreatedDate(e.target.value)}
                      required
                      className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="treated-product-input"
                      className="block text-[18px] font-bold text-[#17201A]"
                    >
                      {t.histTreatedProductLabel}
                    </label>
                    <input
                      id="treated-product-input"
                      type="text"
                      value={treatedProduct}
                      onChange={(e) => setTreatedProduct(e.target.value.slice(0, 80))}
                      className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="treated-amount-input"
                    className="block text-[18px] font-bold text-[#17201A]"
                  >
                    {t.histTreatedAmountLabel}
                  </label>
                  <input
                    id="treated-amount-input"
                    type="text"
                    value={treatedAmount}
                    onChange={(e) => setTreatedAmount(e.target.value.slice(0, 80))}
                    className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="treated-notes-input"
                    className="block text-[18px] font-bold text-[#17201A]"
                  >
                    {t.resTreatedNotesLabel}
                  </label>
                  <textarea
                    id="treated-notes-input"
                    rows={2}
                    value={treatedNotes}
                    onChange={(e) => setTreatedNotes(e.target.value.slice(0, 300))}
                    className="w-full rounded-xl border border-[#C9D2C5] bg-white px-4 py-3 text-[18px] text-[#17201A]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
                >
                  {t.resTreatedSave}
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

interface FeedbackCardProps {
  t: Translations;
  language: Language;
  feedback?: ScanFeedback;
  showNoForm: boolean;
  feedbackReason: 'wrong_crop' | 'wrong_problem' | 'unsafe_advice' | 'other';
  feedbackNote: string;
  feedbackStatusMsg: string;
  translationReported: boolean;
  onYes: () => void;
  onToggleNo: () => void;
  onReasonChange: (val: 'wrong_crop' | 'wrong_problem' | 'unsafe_advice' | 'other') => void;
  onNoteChange: (val: string) => void;
  onSubmitNo: (e: React.FormEvent) => void;
  onReportTranslation: () => void;
}

function FeedbackCard({
  t,
  language,
  feedback,
  showNoForm,
  feedbackReason,
  feedbackNote,
  feedbackStatusMsg,
  translationReported,
  onYes,
  onToggleNo,
  onReasonChange,
  onNoteChange,
  onSubmitNo,
  onReportTranslation,
}: FeedbackCardProps) {
  const showBadTranslationBtn = language === 'yo' || language === 'ig' || language === 'ha';

  return (
    <section
      aria-labelledby="helpful-heading"
      className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4"
    >
      <SectionHeading id="helpful-heading" title={t.resHelpfulTitle} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onYes}
          aria-pressed={feedback?.helpful === true}
          className={`min-h-[56px] rounded-2xl border-2 px-5 text-[18px] font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors ${
            feedback?.helpful === true
              ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
              : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
          }`}
        >
          <ThumbsUp className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.resHelpfulYes}</span>
        </button>

        <button
          type="button"
          onClick={onToggleNo}
          aria-expanded={showNoForm}
          className={`min-h-[56px] rounded-2xl border-2 px-5 text-[18px] font-bold inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors ${
            feedback?.helpful === false && !showNoForm
              ? 'border-[#991B1B] bg-[#FEE2E2]/60 text-[#991B1B]'
              : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#991B1B]'
          }`}
        >
          <ThumbsDown className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.resHelpfulNo}</span>
        </button>
      </div>

      {showNoForm && (
        <form
          onSubmit={onSubmitNo}
          className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-3"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="feedback-reason-select"
              className="block text-[18px] font-bold text-[#17201A]"
            >
              {t.resFeedbackReasonLabel}
            </label>
            <select
              id="feedback-reason-select"
              value={feedbackReason}
              onChange={(e) =>
                onReasonChange(
                  e.target.value as
                    | 'wrong_crop'
                    | 'wrong_problem'
                    | 'unsafe_advice'
                    | 'other',
                )
              }
              className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A]"
            >
              <option value="wrong_crop">{t.resReasonWrongCrop}</option>
              <option value="wrong_problem">{t.resReasonWrongProblem}</option>
              <option value="unsafe_advice">{t.resReasonUnsafeAdvice}</option>
              <option value="other">{t.resReasonOther}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="feedback-note-input"
              className="block text-[18px] font-bold text-[#17201A]"
            >
              {t.resFeedbackNoteLabel}
            </label>
            <textarea
              id="feedback-note-input"
              rows={3}
              value={feedbackNote}
              onChange={(e) => onNoteChange(e.target.value.slice(0, 400))}
              className="w-full rounded-xl border border-[#C9D2C5] bg-white px-4 py-3 text-[18px] text-[#17201A]"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
          >
            {t.resFeedbackSubmit}
          </button>
        </form>
      )}

      {showBadTranslationBtn && (
        <div>
          <button
            type="button"
            onClick={onReportTranslation}
            className={`min-h-[48px] inline-flex items-center gap-2 rounded-xl border px-4 text-base font-bold cursor-pointer ${
              translationReported
                ? 'border-[#B45309] bg-[#FEF3E2] text-[#78350F]'
                : 'border-[#C9D2C5] bg-white text-[#4C5950] hover:text-[#17201A]'
            }`}
          >
            <Flag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.resReportBadTranslation}</span>
          </button>
        </div>
      )}

      {feedbackStatusMsg && (
        <p role="status" className="text-[18px] font-bold text-[#14532D]">
          {feedbackStatusMsg}
        </p>
      )}
    </section>
  );
}
