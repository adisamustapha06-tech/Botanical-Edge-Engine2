import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  BookmarkPlus,
  Bug,
  Camera,
  CheckCircle2,
  CircleDot,
  CloudRain,
  Droplets,
  FlaskConical,
  HelpCircle,
  Leaf,
  Loader2,
  Mic,
  Search,
  Share2,
  ShieldAlert,
  Sparkles,
  Sprout,
  Square,
  Volume2,
  Wheat,
  X,
  XCircle,
} from 'lucide-react';
import type { Language } from '../lib/constants';
import {
  CODEX_CROPS,
  CODEX_CROP_IMAGE_MAP,
  CODEX_ENTRIES,
  CODEX_ENTRY_IMAGE_MAP,
  CODEX_SYMPTOMS,
  getCodexEntryById,
  getCodexEntryText,
  getRelatedCodexEntries,
  searchCodex,
  type CodexCrop,
  type CodexEntry,
  type CodexProblemType,
  type CodexSymptomId,
} from '../lib/codex';
import { CODEX_UI } from '../lib/codexTranslations';
import { FREE_CROP_RECORD_LIMIT } from '../lib/cropRecordConfig';
import {
  addCropActivity,
  createCropRecord,
  getCropUsageStatus,
  listCropRecords,
  type CropRecord,
} from '../lib/cropRecordStorage';
import { formatMessage } from '../lib/i18n';
import type { CropOption } from '../lib/scanConfig';
import type { ActorInfo } from '../lib/teamService';
import { AppPhoto } from './AppPhoto';

interface CropCodexScreenProps {
  language: Language;
  userId: string;
  actor?: ActorInfo;
  initialEntryId?: string | null;
  initialCrop?: CodexCrop | null;
  initialQuery?: string;
  onBackToHome: () => void;
  onScanCrop: (crop: CropOption) => void;
  onAskVoice: (question: string) => void;
  onNotify?: (message: string) => void;
}

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

const VALID_SCAN_CROPS: readonly CropOption[] = [
  'maize',
  'rice',
  'cassava',
  'yam',
  'plantain',
  'tomato',
  'pepper',
  'cocoa',
];

function toScanCropOption(crop: CodexCrop): CropOption {
  return VALID_SCAN_CROPS.includes(crop) ? crop : 'other';
}

function getTypeIcon(type: CodexProblemType) {
  switch (type) {
    case 'disease':
      return AlertTriangle;
    case 'pest':
      return Bug;
    case 'nutrient':
      return FlaskConical;
    case 'water_weather':
      return CloudRain;
  }
}

function getSymptomIcon(symptom: CodexSymptomId) {
  switch (symptom) {
    case 'yellow_leaves':
      return Leaf;
    case 'spots_leaves':
      return CircleDot;
    case 'holes_leaves':
      return Bug;
    case 'white_powder':
      return Sparkles;
    case 'wilting':
      return Droplets;
    case 'rotting_roots':
      return AlertTriangle;
    case 'curled_leaves':
      return Sprout;
    case 'small_fruits':
      return Wheat;
  }
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function CropCodexScreen({
  language,
  userId,
  actor,
  initialEntryId,
  initialCrop,
  initialQuery = '',
  onBackToHome,
  onScanCrop,
  onAskVoice,
  onNotify,
}: CropCodexScreenProps) {
  const ui = CODEX_UI[language];

  const [viewState, setViewState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(initialEntryId ?? null);
  const [selectedCrop, setSelectedCrop] = useState<CodexCrop | null>(initialCrop ?? null);
  const [selectedType, setSelectedType] = useState<CodexProblemType | 'all'>('all');
  const [selectedSymptom, setSelectedSymptom] = useState<CodexSymptomId | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Save to crop record picker state
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ kind: 'ok' | 'limit' | 'error'; text: string } | null>(null);
  const [savedRecords, setSavedRecords] = useState<CropRecord[]>([]);

  const speechActiveRef = useRef(false);

  // Initialize cleanly offline with retryable error guard
  const runInit = () => {
    setViewState('loading');
    try {
      if (!Array.isArray(CODEX_ENTRIES) || CODEX_ENTRIES.length === 0) {
        setViewState('error');
        return;
      }
      setViewState('ready');
    } catch {
      setViewState('error');
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(runInit, 60);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (initialEntryId !== undefined) {
      setSelectedEntryId(initialEntryId ?? null);
    }
  }, [initialEntryId]);

  useEffect(() => {
    if (initialCrop !== undefined) {
      setSelectedCrop(initialCrop ?? null);
    }
  }, [initialCrop]);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  // Cancel speech on unmount or entry change
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      speechActiveRef.current = false;
    };
  }, [selectedEntryId]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    speechActiveRef.current = false;
    setIsSpeaking(false);
  };

  const selectedEntry: CodexEntry | undefined = selectedEntryId
    ? getCodexEntryById(selectedEntryId)
    : undefined;

  const getTypeLabel = (type: CodexProblemType): string => {
    switch (type) {
      case 'disease':
        return ui.filterDisease;
      case 'pest':
        return ui.filterPest;
      case 'nutrient':
        return ui.filterNutrient;
      case 'water_weather':
        return ui.filterWaterWeather;
    }
  };

  const filteredEntries = useMemo(() => {
    try {
      return searchCodex(query, selectedCrop, {
        language,
        type: selectedType,
        symptom: selectedSymptom,
      });
    } catch {
      return [];
    }
  }, [query, selectedCrop, language, selectedType, selectedSymptom]);

  const handleOpenEntry = (entry: CodexEntry) => {
    stopSpeech();
    setSaveOpen(false);
    setSaveFeedback(null);
    setSelectedEntryId(entry.id);
    window.scrollTo({ top: 0 });
  };

  const handleBackFromEntry = () => {
    stopSpeech();
    setSaveOpen(false);
    setSaveFeedback(null);
    setSelectedEntryId(null);
    window.scrollTo({ top: 0 });
  };

  const handleToggleListen = (entry: CodexEntry) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onNotify?.(ui.errorBody);
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const loc = getCodexEntryText(entry, language);
    const cropLabel = ui.crops[entry.crop];
    const parts = [
      `${loc.name}. ${cropLabel}. ${getTypeLabel(entry.type)}.`,
      `${ui.secWhatYouSee}: ${language === 'en' ? entry.symptoms : loc.symptomsShort}`,
      `${ui.secFirstSteps}: ${language === 'en' ? entry.firstSteps.join('. ') : loc.firstStepShort}`,
      `${ui.secAskOfficer}: ${entry.askOfficer}`,
      ui.followLabelNote,
    ];
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(parts.join(' '));
    utter.lang = SPEECH_LANG_MAP[language];
    utter.rate = 0.92;
    utter.onend = () => {
      speechActiveRef.current = false;
      setIsSpeaking(false);
    };
    utter.onerror = () => {
      speechActiveRef.current = false;
      setIsSpeaking(false);
    };
    speechActiveRef.current = true;
    setIsSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const handleShare = async (entry: CodexEntry) => {
    const loc = getCodexEntryText(entry, language);
    const cropLabel = ui.crops[entry.crop];
    const textLines = [
      `BEE - ${loc.name} (${cropLabel})`,
      `${getTypeLabel(entry.type)} · ${entry.statusLabel}`,
      '',
      `${ui.secWhatYouSee}: ${language === 'en' ? entry.symptoms : loc.symptomsShort}`,
      `${ui.secFirstSteps}: ${language === 'en' ? entry.firstSteps[0] : loc.firstStepShort}`,
      `${ui.secWhatNotToDo}: ${entry.whatNotToDo[0] ?? ''}`,
      `${ui.secAskOfficer}: ${entry.askOfficer}`,
      '',
      entry.productTypes.length > 0
        ? `${ui.secProductTypes}: ${entry.productTypes.join(', ')}. ${ui.followLabelNote}`
        : ui.noChemicalNote,
      '',
      ui.safetyLine,
    ];
    const shareText = textLines.join('\n');

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `${loc.name} - ${cropLabel}`,
          text: shareText,
        });
        return;
      }
    } catch {
      // User cancelled share or share unsupported — fall back to clipboard below
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        onNotify?.(ui.shareCopied);
        return;
      }
    } catch {
      // Ignore clipboard error
    }
    onNotify?.(ui.shareCopied);
  };

  const handleOpenSavePicker = (entry: CodexEntry) => {
    setSaveFeedback(null);
    const all = listCropRecords(userId).filter((r) => r.status === 'active');
    // Put matching crop records first
    const sorted = [...all].sort((a, b) => {
      const aMatch = a.crop.toLowerCase().includes(entry.crop) ? 0 : 1;
      const bMatch = b.crop.toLowerCase().includes(entry.crop) ? 0 : 1;
      return aMatch - bMatch;
    });
    setSavedRecords(sorted);
    setSaveOpen(true);
  };

  const handleSaveToExistingRecord = (entry: CodexEntry, record: CropRecord) => {
    const loc = getCodexEntryText(entry, language);
    const note = [
      `Codex: ${loc.name} (${ui.draftBadge})`,
      `${ui.secWhatYouSee}: ${loc.symptomsShort}`,
      `${ui.secFirstSteps}: ${loc.firstStepShort}`,
    ].join(' — ');

    const res = addCropActivity(userId, record.id, {
      type: 'other',
      date: getTodayIsoDate(),
      notes: note,
      addedById: actor?.id,
      addedByName: actor?.name,
    });

    if (!res.ok) {
      if (res.reason === 'limit_reached') {
        setSaveFeedback({
          kind: 'limit',
          text: formatMessage(ui.limitReachedBody, { limit: FREE_CROP_RECORD_LIMIT }),
        });
      } else {
        setSaveFeedback({ kind: 'error', text: ui.errorBody });
      }
      return;
    }

    const msg = formatMessage(ui.savedToRecordMsg, {
      remaining: res.usage.remaining,
      limit: res.usage.limit,
    });
    setSaveFeedback({ kind: 'ok', text: msg });
    setSaveOpen(false);
    onNotify?.(msg);
  };

  const handleSaveAsNewRecord = (entry: CodexEntry) => {
    const loc = getCodexEntryText(entry, language);
    const created = createCropRecord(userId, {
      crop: ui.crops[entry.crop],
      farmName: '',
      sector: 'SEC-A1',
      plantingDate: getTodayIsoDate(),
      areaOrPlants: '',
      seedSource: '',
      soilType: 'loam',
      waterSource: 'rain',
      stage: 'vegetative',
      addedById: actor?.id,
      addedByName: actor?.name,
    });

    if (!created.ok) {
      if (created.reason === 'limit_reached') {
        setSaveFeedback({
          kind: 'limit',
          text: formatMessage(ui.limitReachedBody, { limit: FREE_CROP_RECORD_LIMIT }),
        });
      } else {
        setSaveFeedback({ kind: 'error', text: ui.errorBody });
      }
      return;
    }

    // Attach the Codex note onto the newly created record without double-charging if limit is tight
    const usageAfterCreate = getCropUsageStatus(userId);
    if (usageAfterCreate.canAdd) {
      addCropActivity(userId, created.data.id, {
        type: 'other',
        date: getTodayIsoDate(),
        notes: `Codex: ${loc.name} (${ui.draftBadge}) — ${loc.firstStepShort}`,
        addedById: actor?.id,
        addedByName: actor?.name,
      });
    }

    const finalUsage = getCropUsageStatus(userId);
    const msg = formatMessage(ui.savedNewRecordMsg, {
      remaining: finalUsage.remaining,
      limit: finalUsage.limit,
    });
    setSaveFeedback({ kind: 'ok', text: msg });
    setSaveOpen(false);
    onNotify?.(msg);
  };

  // ==================== LOADING & ERROR STATES ====================

  if (viewState === 'loading') {
    return (
      <div className="space-y-6 pb-8">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[56px] inline-flex items-center gap-2 rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{ui.back}</span>
        </button>

        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-10 text-center space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#4D7C0F] mx-auto" aria-hidden="true" />
          <p className="text-[18px] font-bold text-[#17201A]">{ui.loadingText}</p>
        </div>
      </div>
    );
  }

  if (viewState === 'error') {
    return (
      <div className="space-y-6 pb-8">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[56px] inline-flex items-center gap-2 rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{ui.back}</span>
        </button>

        <section className="rounded-3xl bg-white border-2 border-[#DC2626] p-6 sm:p-8 space-y-4 text-center">
          <AlertTriangle className="h-10 w-10 text-[#991B1B] mx-auto" aria-hidden="true" />
          <h1 className="font-display text-[26px] font-black text-[#17201A]">{ui.errorTitle}</h1>
          <p className="text-[18px] text-[#4C5950]">{ui.errorBody}</p>
          <button
            type="button"
            onClick={runInit}
            className="min-h-[56px] w-full sm:w-auto rounded-2xl bg-[#14532D] px-8 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
          >
            {ui.tryAgain}
          </button>
        </section>
      </div>
    );
  }

  // ==================== ENTRY DETAIL VIEW ====================

  if (selectedEntry) {
    const loc = getCodexEntryText(selectedEntry, language);
    const TypeIcon = getTypeIcon(selectedEntry.type);
    const verifiedPhoto = CODEX_ENTRY_IMAGE_MAP[selectedEntry.id];
    const related = getRelatedCodexEntries(selectedEntry, 4);
    const usage = getCropUsageStatus(userId);

    return (
      <div className="space-y-5 pb-10">
        <button
          type="button"
          onClick={handleBackFromEntry}
          className="min-h-[56px] inline-flex items-center gap-2 rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.back}</span>
        </button>

        {/* Top Header Card */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
          {verifiedPhoto ? (
            <div className="overflow-hidden rounded-2xl border border-[#E2E7DF]">
              <AppPhoto
                src={verifiedPhoto}
                alt={`${loc.name} - ${ui.crops[selectedEntry.crop]}`}
                width={800}
                height={500}
                aspectClass="aspect-[16/10]"
                roundedClass="rounded-none"
                fallbackIcon={TypeIcon}
                cornerIcon={TypeIcon}
                priority
              />
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#E2E7DF]">
              <AppPhoto
                alt={ui.crops[selectedEntry.crop]}
                width={800}
                height={500}
                aspectClass="aspect-[16/10]"
                roundedClass="rounded-none"
                fallbackIcon={TypeIcon}
                fallbackLabel={ui.crops[selectedEntry.crop]}
              />
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#E8F1EC] px-3 py-1.5 text-[16px] font-bold text-[#14532D]">
              <BookOpen className="h-4 w-4 text-[#4D7C0F]" aria-hidden="true" />
              <span>{ui.crops[selectedEntry.crop]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] bg-white px-3 py-1.5 text-[16px] font-bold text-[#17201A]">
              <TypeIcon className="h-4 w-4 text-[#4D7C0F]" aria-hidden="true" />
              <span>{getTypeLabel(selectedEntry.type)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#F5D0A9] bg-[#FEF3E2] px-3 py-1.5 text-[16px] font-bold text-[#92400E]">
              <HelpCircle className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
              <span>{selectedEntry.statusLabel}</span>
            </span>
          </div>

          <div>
            <h1 className="font-display text-[28px] sm:text-[34px] font-black text-[#17201A] leading-tight">
              {loc.name}
            </h1>
            <div className="mt-2 h-1 w-14 rounded-full bg-[#84CC16]" aria-hidden="true" />
          </div>

          {/* Primary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleToggleListen(selectedEntry)}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Square className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{ui.btnStopListening}</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{ui.btnListen}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onScanCrop(toScanCropOption(selectedEntry.crop))}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Camera className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
              <span>{ui.btnScanCrop}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onAskVoice(`${ui.crops[selectedEntry.crop]}: ${loc.name}. ${loc.symptomsShort}`)
              }
              className="min-h-[56px] rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:border-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Mic className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
              <span>{ui.btnAskVoice}</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenSavePicker(selectedEntry)}
              className="min-h-[56px] rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:border-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <BookmarkPlus className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
              <span>{ui.btnSaveRecord}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleShare(selectedEntry)}
              className="min-h-[56px] sm:col-span-2 rounded-2xl border border-[#C9D2C5] bg-[#F5F6F4] px-5 text-[18px] font-bold text-[#17201A] hover:border-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Share2 className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
              <span>{ui.btnShare}</span>
            </button>
          </div>

          {saveFeedback && (
            <div
              role="status"
              className={`rounded-2xl border p-4 text-[18px] font-bold flex items-start gap-2.5 ${
                saveFeedback.kind === 'ok'
                  ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                  : saveFeedback.kind === 'limit'
                    ? 'border-[#F5D0A9] bg-[#FEF3E2] text-[#92400E]'
                    : 'border-[#DC2626] bg-[#FEE2E2] text-[#991B1B]'
              }`}
            >
              {saveFeedback.kind === 'ok' ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-1" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-5 w-5 shrink-0 mt-1" aria-hidden="true" />
              )}
              <span>{saveFeedback.text}</span>
            </div>
          )}

          {saveOpen && (
            <div className="rounded-2xl border-2 border-[#14532D] bg-[#F5F6F4] p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-[20px] font-black text-[#17201A]">
                    {ui.pickRecordTitle}
                  </h2>
                  <p className="text-[16px] text-[#4C5950]">
                    {formatMessage(ui.recordLimitNote, { limit: usage.limit })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSaveOpen(false)}
                  aria-label={ui.cancelBtn}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white border border-[#C9D2C5] text-[#17201A] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {!usage.canAdd ? (
                <div className="rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] p-4 space-y-1">
                  <p className="text-[18px] font-bold text-[#92400E]">{ui.limitReachedTitle}</p>
                  <p className="text-[18px] text-[#78350F]">
                    {formatMessage(ui.limitReachedBody, { limit: usage.limit })}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {savedRecords.map((rec) => (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => handleSaveToExistingRecord(selectedEntry, rec)}
                      className="w-full min-h-[56px] rounded-xl bg-white border border-[#C9D2C5] hover:border-[#14532D] px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-[18px] font-bold text-[#17201A]">
                        {rec.crop} · {rec.sector}
                      </span>
                      <span className="text-[16px] font-bold text-[#14532D] shrink-0">
                        {rec.plantingDate}
                      </span>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handleSaveAsNewRecord(selectedEntry)}
                    className="w-full min-h-[56px] rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
                  >
                    {ui.createNewRecordBtn} ({ui.crops[selectedEntry.crop]})
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* What you see */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secWhatYouSee}</h2>
          {language !== 'en' && (
            <p className="text-[18px] font-bold text-[#17201A] leading-relaxed">
              {loc.symptomsShort}
            </p>
          )}
          <p className="text-[18px] text-[#17201A] leading-relaxed">{selectedEntry.symptoms}</p>
        </section>

        {/* Likely cause */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secLikelyCause}</h2>
          <p className="text-[18px] text-[#17201A] leading-relaxed">{selectedEntry.likelyCause}</p>
        </section>

        {/* What to do first */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secFirstSteps}</h2>
          {language !== 'en' && (
            <p className="rounded-2xl bg-[#E8F1EC] p-3.5 text-[18px] font-bold text-[#14532D] leading-relaxed">
              {loc.firstStepShort}
            </p>
          )}
          <ol className="space-y-3 list-decimal list-inside text-[18px] text-[#17201A] leading-relaxed">
            {selectedEntry.firstSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        {/* What NOT to do */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#991B1B]">{ui.secWhatNotToDo}</h2>
          <ul className="space-y-2.5 text-[18px] text-[#17201A] leading-relaxed">
            {selectedEntry.whatNotToDo.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <XCircle className="h-5 w-5 text-[#991B1B] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Prevention */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secPrevention}</h2>
          <ul className="space-y-2.5 text-[18px] text-[#17201A] leading-relaxed">
            {selectedEntry.prevention.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#4D7C0F] shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* When to ask an extension officer */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secAskOfficer}</h2>
          <p className="text-[18px] text-[#17201A] leading-relaxed">{selectedEntry.askOfficer}</p>
        </section>

        {/* Typical product types */}
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <h2 className="font-display text-[22px] font-black text-[#14532D]">{ui.secProductTypes}</h2>
          {selectedEntry.productTypes.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-2">
                {selectedEntry.productTypes.map((active) => (
                  <span
                    key={active}
                    className="rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-3.5 py-2 text-[18px] font-bold text-[#17201A]"
                  >
                    {active}
                  </span>
                ))}
              </div>
              <p className="text-[18px] font-bold text-[#14532D]">{ui.followLabelNote}</p>
            </>
          ) : (
            <p className="text-[18px] text-[#4C5950] leading-relaxed">{ui.noChemicalNote}</p>
          )}
        </section>

        {/* Safety line */}
        <section className="rounded-2xl border border-[#F5D0A9] bg-[#FEF3E2] p-4 flex items-start gap-3">
          <ShieldAlert className="h-6 w-6 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[18px] font-bold text-[#78350F] leading-relaxed">{ui.safetyLine}</p>
        </section>

        {/* Related problems */}
        {related.length > 0 && (
          <section className="space-y-3 pt-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">
              {ui.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {related.map((item) => {
                const itemLoc = getCodexEntryText(item, language);
                const ItemIcon = getTypeIcon(item.type);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenEntry(item)}
                    className="min-h-[76px] rounded-2xl bg-white border border-[#E2E7DF] hover:border-[#14532D] p-4 text-left flex flex-col gap-1 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[18px] font-bold text-[#17201A] leading-snug">
                        {itemLoc.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F1EC] px-2.5 py-1 text-[14px] font-bold text-[#14532D] shrink-0">
                        <ItemIcon className="h-3.5 w-3.5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{ui.crops[item.crop]}</span>
                      </span>
                    </div>
                    <p className="text-[16px] text-[#4C5950] line-clamp-1">{itemLoc.symptomsShort}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // ==================== BROWSE / SEARCH VIEW ====================

  const filterChips: Array<{ id: CodexProblemType | 'all'; label: string; icon: typeof Leaf }> = [
    { id: 'all', label: ui.filterAll, icon: BookOpen },
    { id: 'disease', label: ui.filterDisease, icon: AlertTriangle },
    { id: 'pest', label: ui.filterPest, icon: Bug },
    { id: 'nutrient', label: ui.filterNutrient, icon: FlaskConical },
    { id: 'water_weather', label: ui.filterWaterWeather, icon: CloudRain },
  ];

  const renderSymptomButtons = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {CODEX_SYMPTOMS.map((symId) => {
        const Icon = getSymptomIcon(symId);
        const active = selectedSymptom === symId;
        return (
          <button
            key={symId}
            type="button"
            onClick={() => setSelectedSymptom(active ? null : symId)}
            aria-pressed={active}
            className={`min-h-[56px] rounded-2xl border-2 px-4 py-3 text-left flex items-center gap-3 cursor-pointer transition-colors ${
              active
                ? 'border-[#14532D] bg-[#E8F1EC] text-[#14532D]'
                : 'border-[#E2E7DF] bg-white text-[#17201A] hover:border-[#14532D]'
            }`}
          >
            <Icon className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
            <span className="text-[18px] font-bold leading-snug">{ui.symptoms[symId]}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-[30px] sm:text-[36px] font-black text-[#14532D] leading-tight">
            {ui.titleBefore}
            <span className="text-[#4D7C0F]">{ui.titleHighlight}</span>
          </h1>
          <div className="mt-2 h-1 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
          <p className="mt-2.5 text-[18px] text-[#4C5950]">{ui.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[56px] inline-flex items-center gap-2 rounded-2xl border border-[#C9D2C5] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.back}</span>
        </button>
      </div>

      {/* Large search bar */}
      <div className="relative">
        <label htmlFor="codex-search-input" className="sr-only">
          {ui.searchLabel}
        </label>
        <Search
          className="h-6 w-6 text-[#4D7C0F] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          id="codex-search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ui.searchPlaceholder}
          className="w-full min-h-[60px] rounded-2xl border-2 border-[#C9D2C5] bg-white pl-12 pr-24 text-[18px] text-[#17201A] placeholder:text-[#6B766E] focus:outline-none focus:border-[#14532D]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="min-h-[44px] absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-[#F5F6F4] border border-[#C9D2C5] px-3 text-[16px] font-bold text-[#17201A] hover:bg-[#E8F1EC] cursor-pointer"
          >
            {ui.clearSearch}
          </button>
        )}
      </div>

      {/* 8 crop cards in two-row grid (no sideways scrolling) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-[22px] font-black text-[#17201A]">{ui.cropsHeading}</h2>
          {selectedCrop && (
            <button
              type="button"
              onClick={() => setSelectedCrop(null)}
              className="min-h-[44px] rounded-xl border border-[#14532D] bg-white px-3.5 text-[16px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
            >
              {ui.allCrops}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CODEX_CROPS.map((crop) => {
            const active = selectedCrop === crop;
            const photoSrc = CODEX_CROP_IMAGE_MAP[crop];
            return (
              <button
                key={crop}
                type="button"
                onClick={() => setSelectedCrop(active ? null : crop)}
                aria-pressed={active}
                className={`rounded-2xl overflow-hidden border-2 bg-white text-left cursor-pointer transition-colors ${
                  active
                    ? 'border-[#14532D] ring-2 ring-[#84CC16]'
                    : 'border-[#E2E7DF] hover:border-[#14532D]'
                }`}
              >
                <AppPhoto
                  src={photoSrc}
                  alt={ui.crops[crop]}
                  width={480}
                  height={300}
                  aspectClass="aspect-[16/10]"
                  roundedClass="rounded-none"
                  fallbackIcon={Sprout}
                  fallbackLabel={ui.crops[crop]}
                  compactFallback
                />
                <div className="px-3 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[18px] font-bold text-[#17201A] truncate">
                    {ui.crops[crop]}
                  </span>
                  {active && (
                    <CheckCircle2 className="h-5 w-5 text-[#14532D] shrink-0" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick filter chips with icon and word */}
      <section className="flex flex-wrap gap-2.5" aria-label="Problem type filters">
        {filterChips.map((chip) => {
          const Icon = chip.icon;
          const active = selectedType === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setSelectedType(chip.id)}
              aria-pressed={active}
              className={`min-h-[56px] rounded-2xl border-2 px-4 inline-flex items-center gap-2 text-[18px] font-bold cursor-pointer transition-colors ${
                active
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${active ? 'text-[#84CC16]' : 'text-[#4D7C0F]'}`}
                aria-hidden="true"
              />
              <span>{chip.label}</span>
            </button>
          );
        })}
      </section>

      {/* "What do you see?" symptom helper */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[22px] font-black text-[#14532D]">
              {ui.symptomHelperTitle}
            </h2>
            <p className="text-[18px] text-[#4C5950]">{ui.symptomHelperNote}</p>
          </div>
          {selectedSymptom && (
            <button
              type="button"
              onClick={() => setSelectedSymptom(null)}
              className="min-h-[44px] rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-3.5 text-[16px] font-bold text-[#17201A] cursor-pointer"
            >
              {ui.clearSearch}
            </button>
          )}
        </div>
        {renderSymptomButtons()}
      </section>

      {/* Results list */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[18px] font-bold text-[#14532D]">
            {formatMessage(ui.resultsCount, { count: filteredEntries.length })}
          </p>
          <span className="text-[16px] font-bold text-[#92400E] bg-[#FEF3E2] border border-[#F5D0A9] rounded-xl px-3 py-1">
            {ui.draftNote}
          </span>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E2E7DF] p-6 space-y-4">
            <div className="text-center space-y-1.5">
              <Search className="h-9 w-9 text-[#4D7C0F] mx-auto" aria-hidden="true" />
              <h2 className="font-display text-[24px] font-black text-[#17201A]">
                {ui.noMatchTitle}
              </h2>
              <p className="text-[18px] text-[#4C5950]">{ui.noMatchHint}</p>
            </div>
            {renderSymptomButtons()}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCrop(null);
                  setSelectedType('all');
                  setSelectedSymptom(null);
                }}
                className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
              >
                {ui.clearSearch}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredEntries.map((entry) => {
              const loc = getCodexEntryText(entry, language);
              const TypeIcon = getTypeIcon(entry.type);
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleOpenEntry(entry)}
                  className="min-h-[112px] rounded-2xl bg-white border border-[#E2E7DF] hover:border-[#14532D] p-5 text-left flex flex-col justify-between gap-2.5 cursor-pointer transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#E8F1EC] px-2.5 py-1 text-[14px] font-bold text-[#14532D]">
                        <Sprout className="h-3.5 w-3.5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{ui.crops[entry.crop]}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#C9D2C5] bg-white px-2.5 py-1 text-[14px] font-bold text-[#17201A]">
                        <TypeIcon className="h-3.5 w-3.5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{getTypeLabel(entry.type)}</span>
                      </span>
                      <span className="inline-flex items-center rounded-lg border border-[#F5D0A9] bg-[#FEF3E2] px-2.5 py-1 text-[14px] font-bold text-[#92400E]">
                        {ui.draftBadge}
                      </span>
                    </div>

                    <h3 className="font-display text-[21px] font-black text-[#17201A] leading-snug">
                      {loc.name}
                    </h3>
                  </div>

                  <p className="text-[18px] text-[#4C5950] leading-snug line-clamp-2">
                    {loc.symptomsShort}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
