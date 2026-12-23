import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flag,
  HelpCircle,
  Loader2,
  Mic,
  MicOff,
  Pause,
  Play,
  Send,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { IMAGES, type Language } from '../lib/constants';
import { AppPhoto } from './AppPhoto';
import { buildAskContext, type AskContextPayload } from '../lib/askContext';
import { CODEX_UI } from '../lib/codexTranslations';
import { formatMessage, type Translations } from '../lib/i18n';
import {
  loadToneFeedback,
  saveToneFeedback,
  selectToneExamples,
  type AskLanguage,
  type ToneFeedbackEntry,
} from '../lib/toneExamples';

interface AskVoiceScreenProps {
  t: Translations;
  language: Language;
  userId: string;
  activeScanId?: string;
  initialQuestion?: string;
  onBackToHome: () => void;
  onNotify?: (message: string) => void;
}

interface GroundedSource {
  url: string;
  title: string;
}

interface AskTurn {
  id: string;
  question: string;
  answer: string;
  language: AskLanguage;
  sources: GroundedSource[];
  isSimplified?: boolean;
  flaggedNatural?: boolean;
}

const SPEECH_LANG_MAP: Record<AskLanguage, string> = {
  en: 'en-NG',
  pcm: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

type SpeechState = 'idle' | 'playing' | 'paused';

export function AskVoiceScreen({
  t,
  language,
  userId,
  activeScanId,
  initialQuestion,
  onBackToHome,
  onNotify,
}: AskVoiceScreenProps) {
  const [question, setQuestion] = useState(initialQuestion ?? '');
  const [usePidgin, setUsePidgin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [simplifyingId, setSimplifyingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [turns, setTurns] = useState<AskTurn[]>([]);

  // Voice input state
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Read-aloud state
  const [speakingTurnId, setSpeakingTurnId] = useState<string | null>(null);
  const [speechState, setSpeechState] = useState<SpeechState>('idle');

  // "This does not sound natural" feedback state
  const [flaggingTurnId, setFlaggingTurnId] = useState<string | null>(null);
  const [flagNote, setFlagNote] = useState('');
  const [savedNotes, setSavedNotes] = useState<ToneFeedbackEntry[]>(() => loadToneFeedback());
  const [showSavedNotes, setShowSavedNotes] = useState(false);

  const effectiveLang: AskLanguage = language === 'en' && usePidgin ? 'pcm' : language;

  // Live preview of facts BEE looks up before asking
  const previewContext: AskContextPayload = useMemo(
    () => buildAskContext(userId, question, activeScanId),
    [userId, question, activeScanId],
  );

  useEffect(() => {
    if (initialQuestion) {
      setQuestion(initialQuestion);
    }
  }, [initialQuestion]);

  // Reset Pidgin toggle when user switches main app language away from English
  useEffect(() => {
    if (language !== 'en' && usePidgin) {
      setUsePidgin(false);
    }
  }, [language, usePidgin]);

  // Cleanup speech recognition & synthesis on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTurnId(null);
    setSpeechState('idle');
  };

  const handleToggleReadAloud = (turn: AskTurn) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (speakingTurnId === turn.id) {
      if (speechState === 'playing') {
        window.speechSynthesis.pause();
        setSpeechState('paused');
        return;
      }
      if (speechState === 'paused') {
        window.speechSynthesis.resume();
        setSpeechState('playing');
        return;
      }
    }

    stopSpeech();
    const utterance = new SpeechSynthesisUtterance(turn.answer);
    utterance.lang = SPEECH_LANG_MAP[turn.language] || 'en-NG';
    utterance.rate = 0.94;
    utterance.onend = () => {
      setSpeakingTurnId(null);
      setSpeechState('idle');
    };
    utterance.onerror = () => {
      setSpeakingTurnId(null);
      setSpeechState('idle');
    };
    setSpeakingTurnId(turn.id);
    setSpeechState('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleListen = () => {
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setVoiceNote(t.avOfflineError);
      return;
    }
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };
    const SpeechCtor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechCtor) {
      setVoiceNote(t.avMicUnsupported);
      return;
    }

    try {
      const rec = new SpeechCtor();
      rec.lang = SPEECH_LANG_MAP[effectiveLang];
      rec.interimResults = false;
      rec.onresult = (ev) => {
        let spoken = '';
        for (let i = 0; i < ev.results.length; i += 1) {
          spoken += `${ev.results[i][0]?.transcript || ''} `;
        }
        const clean = spoken.trim();
        if (clean) {
          setQuestion(clean);
        }
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setVoiceNote('');
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
      setVoiceNote(t.avMicUnsupported);
    }
  };

  const askServer = async (
    rawQuestion: string,
    mode: 'answer' | 'simplify',
    previousAnswer?: string,
  ): Promise<{ ok: true; answer: string; sources: GroundedSource[] } | { ok: false; message: string }> => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { ok: false, message: t.avOfflineError };
    }

    const context = buildAskContext(userId, rawQuestion, activeScanId);
    const toneExamples = selectToneExamples(effectiveLang, rawQuestion, 3);
    const history = turns.slice(0, 3).map((item) => ({
      question: item.question,
      answer: item.answer,
    }));

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: rawQuestion,
          language: effectiveLang,
          mode,
          previousAnswer,
          context,
          toneExamples,
          history,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.status === 404 && !contentType.includes('application/json')) {
        return { ok: false, message: t.avPreviewNoApi };
      }
      if (!contentType.includes('application/json')) {
        return { ok: false, message: response.status === 404 ? t.avPreviewNoApi : t.avGenericError };
      }

      const payload = (await response.json()) as {
        ok?: boolean;
        answer?: string;
        sources?: GroundedSource[];
        message?: string;
      };
      if (!response.ok || !payload.ok || !payload.answer) {
        return { ok: false, message: payload.message || t.avGenericError };
      }

      return {
        ok: true,
        answer: payload.answer,
        sources: Array.isArray(payload.sources) ? payload.sources : [],
      };
    } catch {
      return { ok: false, message: t.avOfflineError };
    }
  };

  const handleAsk = async (overrideQuestion?: string) => {
    const q = (overrideQuestion ?? question).trim();
    if (!q) {
      setError(t.avMissingQuestion);
      return;
    }
    setError('');
    setVoiceNote('');
    stopSpeech();
    setLoading(true);
    const res = await askServer(q, 'answer');
    setLoading(false);

    if (!res.ok) {
      setError(res.message);
      return;
    }

    const nextTurn: AskTurn = {
      id: `ask_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      question: q,
      answer: res.answer,
      language: effectiveLang,
      sources: res.sources,
    };
    setTurns((prev) => [nextTurn, ...prev]);
    setQuestion('');
  };

  const handleSimplify = async (turn: AskTurn) => {
    setError('');
    stopSpeech();
    setSimplifyingId(turn.id);
    const res = await askServer(turn.question, 'simplify', turn.answer);
    setSimplifyingId(null);

    if (!res.ok) {
      setError(res.message);
      return;
    }

    const nextTurn: AskTurn = {
      id: `ask_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      question: `${t.avSimplifyBtn}: ${turn.question}`,
      answer: res.answer,
      language: turn.language,
      sources: [],
      isSimplified: true,
    };
    setTurns((prev) => [nextTurn, ...prev]);
  };

  const handleSaveNaturalFeedback = (turn: AskTurn) => {
    const saved = saveToneFeedback({
      language: turn.language,
      question: turn.question,
      answer: turn.answer,
      note: flagNote,
    });
    if (saved) {
      setSavedNotes(loadToneFeedback());
      setTurns((prev) =>
        prev.map((item) => (item.id === turn.id ? { ...item, flaggedNatural: true } : item)),
      );
      setFlaggingTurnId(null);
      setFlagNote('');
      onNotify?.(t.avNotNaturalSaved);
    }
  };

  const quickQuestions = [
    t.avQuick1,
    t.avQuick2,
    t.avQuick3,
    t.avQuick4,
    t.avQuick5,
  ];

  const isLowConfScan =
    previewContext.currentScan?.confidence === 'low' ||
    previewContext.currentScan?.problemType === 'unclear';

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-8">
      {/* Header & Back button */}
      <section className="space-y-2">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-1 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>

        <div>
          <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
            {t.avTitleBefore}
            <span className="text-[#4D7C0F]">{t.avTitleHighlight}</span>
          </h1>
          <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
          <p className="mt-3 text-[18px] text-[#4C5950] leading-relaxed">
            {t.avSubtitle}
          </p>
        </div>
      </section>

      {/* What BEE checked first (transparent grounding card) */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#17201A] flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-[#4D7C0F] shrink-0" aria-hidden="true" />
            <span>{t.avCheckedTitle}</span>
          </h2>

          {language === 'en' && (
            <button
              type="button"
              onClick={() => setUsePidgin((prev) => !prev)}
              aria-pressed={usePidgin}
              className={`min-h-[44px] rounded-xl border px-3.5 text-base font-bold cursor-pointer transition-colors ${
                usePidgin
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#14532D] hover:bg-[#E8F1EC]'
              }`}
            >
              {usePidgin ? t.avPidginOn : t.avPidginToggle}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[18px]">
          <div className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-3.5">
            <p className="text-sm font-bold text-[#4C5950]">{t.avScanLabel}</p>
            {previewContext.currentScan ? (
              <p className="font-bold text-[#17201A] mt-0.5 leading-snug">
                {previewContext.currentScan.crop} — {previewContext.currentScan.problemName}
                {previewContext.daysSinceLastScan !== null && (
                  <span className="block text-base font-normal text-[#4C5950] mt-0.5">
                    {formatMessage(t.avDaysSinceScan, { days: previewContext.daysSinceLastScan })}
                  </span>
                )}
              </p>
            ) : (
              <p className="text-[#4C5950] mt-0.5">{t.avNoScanLabel}</p>
            )}
          </div>

          <div className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-3.5">
            <p className="text-sm font-bold text-[#4C5950]">{t.avFarmSizeLabel}</p>
            <p className="font-bold text-[#17201A] mt-0.5 leading-snug">
              {previewContext.farmSizeKnown || t.avSizeMissing}
            </p>
            {previewContext.sectorId && (
              <p className="text-base text-[#4C5950] mt-0.5">
                {t.avSectorLabel}: {previewContext.sectorId}
              </p>
            )}
          </div>

          {previewContext.cropRecord && (
            <div className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-3.5">
              <p className="text-sm font-bold text-[#4C5950]">{t.avCropRecLabel}</p>
              <p className="font-bold text-[#17201A] mt-0.5 leading-snug">
                {previewContext.cropRecord.crop} · {previewContext.cropRecord.sector}
              </p>
              {previewContext.daysSinceLastTreatment !== null && (
                <p className="text-base text-[#4C5950] mt-0.5">
                  {formatMessage(t.avDaysSinceTreat, { days: previewContext.daysSinceLastTreatment })}
                </p>
              )}
            </div>
          )}

          {previewContext.savedMix && (
            <div className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-3.5">
              <p className="text-sm font-bold text-[#4C5950]">{t.avSavedMixLabel}</p>
              <p className="font-bold text-[#17201A] mt-0.5 leading-snug">
                {previewContext.savedMix.productName} · {previewContext.savedMix.totalDisplay}
              </p>
            </div>
          )}
        </div>

        {isLowConfScan && (
          <p className="rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] p-3.5 text-[18px] font-bold text-[#92400E] flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-1" aria-hidden="true" />
            <span>{t.avLowConfNote}</span>
          </p>
        )}

        {previewContext.codexMatches.length > 0 && (
          <div className="rounded-2xl bg-[#EEF6EC] border border-[#C9D2C5] p-3.5 space-y-1.5">
            <p className="text-sm font-bold text-[#14532D]">
              {CODEX_UI[language].voiceCodexMatchedTitle}
            </p>
            <ul className="space-y-1 text-base text-[#17201A]">
              {previewContext.codexMatches.map((m) => (
                <li key={`${m.crop}-${m.title}`} className="font-bold">
                  {m.title} ({m.crop})
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-sm text-[#4C5950] leading-relaxed">
          {previewContext.codexAvailable ? t.avPriceMissing : `${t.avCodexMissing} ${t.avPriceMissing}`}
        </p>
      </section>

      {/* Voice + Text Ask Form */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-base font-bold text-[#4C5950]">{t.avQuickTitle}</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((qText) => (
              <button
                key={qText}
                type="button"
                disabled={loading}
                onClick={() => void handleAsk(qText)}
                className="min-h-[48px] rounded-2xl border border-[#C9D2C5] bg-[#F5F6F4] px-4 text-base font-bold text-[#17201A] hover:border-[#14532D] hover:bg-[#E8F1EC] cursor-pointer disabled:opacity-50"
              >
                {qText}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleAsk();
          }}
          className="space-y-3"
        >
          <label htmlFor="av-question-input" className="block text-[18px] font-bold text-[#17201A]">
            {turns.length > 0 ? t.avFollowUpHint : t.avInputLabel}
          </label>
          <textarea
            id="av-question-input"
            value={question}
            onChange={(e) => setQuestion(e.target.value.slice(0, 500))}
            placeholder={t.avInputPlaceholder}
            rows={2}
            disabled={loading}
            className="w-full rounded-2xl border border-[#C9D2C5] bg-white p-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D] disabled:bg-[#ECEFE9]"
          />

          {voiceNote && (
            <p className="text-base text-[#92400E] font-medium" role="status">
              {voiceNote}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleToggleListen}
              disabled={loading}
              className={`min-h-[56px] rounded-2xl border-2 px-6 text-[20px] font-bold flex items-center justify-center gap-2.5 cursor-pointer transition-colors disabled:opacity-50 ${
                isListening
                  ? 'border-[#991B1B] bg-[#FEE2E2] text-[#991B1B]'
                  : 'border-[#14532D] bg-white text-[#14532D] hover:bg-[#E8F1EC]'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.avStopSpeakBtn}</span>
                </>
              ) : (
                <>
                  <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.avSpeakBtn}</span>
                </>
              )}
            </button>

            <button
              type="submit"
              disabled={loading}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
                  <span>{t.avThinking}</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                  <span>{t.avAskBtn}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-[#FEE2E2]/80 border border-[#F5B5B5] p-4 text-[18px] font-bold text-[#991B1B] flex items-start gap-2.5"
          >
            <AlertTriangle className="h-5 w-5 shrink-0 mt-1" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}
      </section>

      {/* Conversation Answers */}
      {turns.length === 0 ? (
        <section className="rounded-2xl bg-white border border-[#E2E7DF] p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <div className="mx-auto max-w-sm">
            <AppPhoto
              src={IMAGES.farmField}
              alt={t.imgFarmField}
              width={800}
              height={500}
              aspectClass="aspect-[16/10]"
              roundedClass="rounded-2xl"
              fallbackIcon={HelpCircle}
              fallbackLabel={t.avEmptyTitle}
            />
          </div>
          <h2 className="font-display text-[22px] font-black text-[#17201A]">
            {t.avEmptyTitle}
          </h2>
          <p className="text-[18px] text-[#4C5950] max-w-md mx-auto leading-relaxed">
            {t.avEmptyBody}
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          {turns.map((turn, idx) => {
            const isSpeaking = speakingTurnId === turn.id;
            const showNaturalFlag =
              turn.language === 'yo' || turn.language === 'ig' || turn.language === 'ha';

            return (
              <article
                key={turn.id}
                className={`rounded-3xl bg-white border p-5 sm:p-6 space-y-4 ${
                  idx === 0 ? 'border-[#84CC16]' : 'border-[#E2E7DF]'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#4C5950]">{t.avYouLabel}</p>
                  <p className="text-[18px] font-bold text-[#17201A]">{turn.question}</p>
                </div>

                <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-1.5">
                  <p className="text-sm font-bold text-[#4D7C0F]">{t.avBeeLabel}</p>
                  <p className="text-[20px] leading-relaxed text-[#17201A] font-medium">
                    {turn.answer}
                  </p>
                </div>

                {/* Grounded web sources (only when Google Search returned citations) */}
                {turn.sources.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-sm font-bold text-[#4C5950]">{t.avSourcesLabel}:</p>
                    <div className="flex flex-wrap gap-2">
                      {turn.sources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-3 py-1.5 text-sm font-bold text-[#14532D] hover:bg-[#E8F1EC]"
                        >
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate max-w-[220px]">{src.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Answer Controls: Read aloud, Explain more simply */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleReadAloud(turn)}
                    className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
                  >
                    {isSpeaking && speechState === 'playing' ? (
                      <>
                        <Pause className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{t.avPauseReadBtn}</span>
                      </>
                    ) : isSpeaking && speechState === 'paused' ? (
                      <>
                        <Play className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{t.avReadAloudBtn}</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
                        <span>{t.avReadAloudBtn}</span>
                      </>
                    )}
                  </button>

                  {isSpeaking && (
                    <button
                      type="button"
                      onClick={stopSpeech}
                      className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.avStopReadBtn}</span>
                    </button>
                  )}

                  {!turn.isSimplified && (
                    <button
                      type="button"
                      disabled={simplifyingId === turn.id || loading}
                      onClick={() => void handleSimplify(turn)}
                      className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {simplifyingId === turn.id ? (
                        <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                      )}
                      <span>{t.avSimplifyBtn}</span>
                    </button>
                  )}
                </div>

                {/* "This does not sound natural" button for YO, IG, HA */}
                {showNaturalFlag && (
                  <div className="pt-2 border-t border-[#ECEFE9]">
                    {turn.flaggedNatural ? (
                      <p className="inline-flex items-center gap-2 text-base font-bold text-[#14532D]">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>{t.avNotNaturalSaved}</span>
                      </p>
                    ) : flaggingTurnId === turn.id ? (
                      <div className="space-y-3 rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4">
                        <p className="text-base font-bold text-[#17201A]">{t.avNotNaturalTitle}</p>
                        <input
                          type="text"
                          value={flagNote}
                          onChange={(e) => setFlagNote(e.target.value.slice(0, 400))}
                          placeholder={t.avNotNaturalPlaceholder}
                          className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                        />
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveNaturalFeedback(turn)}
                            className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
                          >
                            {t.avNotNaturalSave}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setFlaggingTurnId(null);
                              setFlagNote('');
                            }}
                            className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] cursor-pointer"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setFlaggingTurnId(turn.id);
                          setFlagNote('');
                        }}
                        className="min-h-[48px] rounded-xl px-2 text-base font-bold text-[#4C5950] hover:text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Flag className="h-4 w-4 text-[#4D7C0F] shrink-0" aria-hidden="true" />
                        <span>{t.avNotNaturalBtn}</span>
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Saved language feedback notes viewer (when any exist on phone) */}
      {savedNotes.length > 0 && (
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-3">
          <button
            type="button"
            onClick={() => setShowSavedNotes((v) => !v)}
            className="min-h-[48px] text-[18px] font-bold text-[#14532D] hover:underline cursor-pointer"
          >
            {formatMessage(t.avSavedNotesToggle, { count: savedNotes.length })}
          </button>
          {showSavedNotes && (
            <ul className="space-y-2.5">
              {savedNotes.map((entry) => (
                <li key={entry.id} className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-3.5 text-base space-y-1">
                  <p className="font-bold text-[#17201A]">
                    [{entry.language.toUpperCase()}] {entry.question}
                  </p>
                  <p className="text-[#4C5950]">{entry.answer}</p>
                  {entry.note && <p className="text-[#14532D] font-bold">{entry.note}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Draft tone examples notice + safety note */}
      <p className="text-sm text-[#4C5950] leading-relaxed">
        {t.avDraftNotice} {t.footerSafetyNote}
      </p>
    </div>
  );
}
