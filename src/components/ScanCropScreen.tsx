import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  Check,
  FlaskConical,
  Leaf,
  Loader2,
  ScanLine,
  Upload,
  X,
} from 'lucide-react';
import type { UserProfile } from '../lib/accountService';
import { CROP_PHOTOS, IMAGES, type Language } from '../lib/constants';
import {
  CROP_OPTIONS,
  SAMPLE_LEAVES,
  SCAN_TIMEOUT_MS,
  type CropOption,
  type SampleLeafItem,
  type ScanAnalysisResult,
} from '../lib/scanConfig';
import {
  compressPhoto,
  getLastScanSettings,
  getRescanTargetScanId,
  saveLastScanSettings,
  saveRealScanResult,
  setRescanTargetScanId,
  type CompressedPhoto,
} from '../lib/scanStorage';
import { canScan, getScanUsage, recordScan, type ScanUsage } from '../lib/scanUsage';
import { formatMessage, type Translations } from '../lib/i18n';
import { AppPhoto } from './AppPhoto';
import { ScanResultScreen, type AttachedScanPayload } from './ScanResultScreen';

interface ScanCropScreenProps {
  t: Translations;
  language: Language;
  user: UserProfile;
  storageUserId?: string;
  hideQuota?: boolean;
  initialCrop?: CropOption;
  onBackToHome: () => void;
  onOpenProPlaceholder: () => void;
  onOpenMixWithResult: (payload: AttachedScanPayload) => void;
  onOpenCropRecordWithResult: (payload: AttachedScanPayload) => void;
  onOpenCodexEntry?: (entryId: string) => void;
  onRealScanSaved: () => void;
}

interface ScanErrorState {
  message: string;
  code: string;
  status?: number;
}

function stripFences(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

export function ScanCropScreen({
  t,
  language,
  user,
  storageUserId,
  hideQuota = false,
  initialCrop,
  onBackToHome,
  onOpenProPlaceholder,
  onOpenMixWithResult,
  onOpenCropRecordWithResult,
  onOpenCodexEntry,
  onRealScanSaved,
}: ScanCropScreenProps) {
  const effectiveId = storageUserId ?? user.id;
  const savedSettings = getLastScanSettings(effectiveId);
  const [crop, setCrop] = useState<CropOption>(initialCrop ?? savedSettings.crop);
  const [sector, setSector] = useState<string>(savedSettings.sector);

  const [usage, setUsage] = useState<ScanUsage>(() =>
    getScanUsage(effectiveId, user.farmer.farmsForFamily),
  );

  // Selected photo state
  const [photo, setPhoto] = useState<CompressedPhoto | null>(null);
  const [activeSample, setActiveSample] = useState<SampleLeafItem | null>(null);

  // Analysis state
  const [loading, setLoading] = useState(false);
  const [loadingIdx, setLoadingIdx] = useState(0);
  const [error, setError] = useState<ScanErrorState | null>(null);
  const [result, setResult] = useState<{
    data: ScanAnalysisResult;
    photoUrl: string;
    isDemo: boolean;
    scanId?: string;
    date: string;
    linkedFromScanId?: string;
  } | null>(null);

  // Desktop camera stream modal
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const mobileCameraInputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Sync usage whenever user changes
  useEffect(() => {
    setUsage(getScanUsage(effectiveId, user.farmer.farmsForFamily));
  }, [effectiveId, user.farmer.farmsForFamily]);

  useEffect(() => {
    if (initialCrop) {
      setCrop(initialCrop);
    }
  }, [initialCrop]);

  // Persist last crop + sector settings
  useEffect(() => {
    saveLastScanSettings(effectiveId, { crop, sector });
  }, [effectiveId, crop, sector]);

  // Rotate loading messages while analysing
  useEffect(() => {
    if (!loading) return;
    setLoadingIdx(0);
    const id = window.setInterval(() => {
      setLoadingIdx((prev) => (prev + 1) % 3);
    }, 2200);
    return () => window.clearInterval(id);
  }, [loading]);

  // Cleanup camera stream & active fetch on unmount
  useEffect(() => {
    return () => {
      stopCameraStream();
      abortRef.current?.abort();
    };
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
  };

  const cropLabel = (c: CropOption): string => {
    const map: Record<CropOption, string> = {
      auto: t.scanCropAuto,
      maize: t.cropMaize,
      cassava: t.cropCassava,
      tomato: t.cropTomato,
      pepper: t.cropPepper,
      yam: t.cropYam,
      rice: t.cropRice,
      cocoa: t.scanCropCocoa,
      plantain: t.scanCropPlantain,
      other: t.scanCropOther,
    };
    return map[c];
  };

  const loadingMessages = [t.loadingMsg1, t.loadingMsg2, t.loadingMsg3];

  const handleFileChosen = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    setActiveSample(null);
    try {
      const compressed = await compressPhoto(file);
      if (compressed.bytes > 1_050_000) {
        setError({ message: t.errPhotoTooLarge, code: 'PHOTO_TOO_LARGE' });
        return;
      }
      setPhoto(compressed);
    } catch (err) {
      console.error('[ScanCropScreen] Image compress failed:', err);
      setError({ message: t.errPhotoDecode, code: 'PHOTO_DECODE_FAILED' });
    }
  };

  const handleOpenCamera = async () => {
    setError(null);
    setCameraError('');

    const isLikelyMobile =
      typeof window !== 'undefined' &&
      (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        window.matchMedia('(pointer: coarse)').matches);

    // On phones, open native rear camera directly via capture="environment"
    if (isLikelyMobile && mobileCameraInputRef.current) {
      mobileCameraInputRef.current.click();
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError({ message: t.errCameraDenied, code: 'CAMERA_UNAVAILABLE' });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play();
        }
      }, 50);
    } catch (err) {
      console.error('[ScanCropScreen] Camera permission denied/error:', err);
      setCameraError(t.errCameraDenied);
      setError({ message: t.errCameraDenied, code: 'CAMERA_DENIED' });
    }
  };

  const handleCaptureFromStream = async () => {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    stopCameraStream();
    setCameraOpen(false);

    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          setError({ message: t.errPhotoDecode, code: 'CAPTURE_FAILED' });
          return;
        }
        try {
          const compressed = await compressPhoto(blob);
          setActiveSample(null);
          setPhoto(compressed);
        } catch (err) {
          console.error('[ScanCropScreen] Capture compression failed:', err);
          setError({ message: t.errPhotoDecode, code: 'PHOTO_DECODE_FAILED' });
        }
      },
      'image/jpeg',
      0.9,
    );
  };

  const loadSampleLeaf = async (sample: SampleLeafItem) => {
    setError(null);
    setActiveSample(sample);
    setCrop(sample.crop);
    try {
      const compressed = await compressPhoto(sample.imageUrl);
      setPhoto(compressed);
    } catch (err) {
      console.error('[ScanCropScreen] Sample load fallback:', err);
      setPhoto({
        dataUrl: sample.imageUrl,
        base64: '',
        mimeType: 'image/jpeg',
        bytes: 0,
      });
    }
  };

  const formatToday = () =>
    new Date().toLocaleDateString('en-NG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

  const handleTestScan = async () => {
    const first = SAMPLE_LEAVES[0];
    setError(null);
    setActiveSample(first);
    setCrop(first.crop);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setResult({
        data: first.results[language] || first.results.en,
        photoUrl: first.imageUrl,
        isDemo: true,
        date: formatToday(),
      });
      window.scrollTo({ top: 0 });
    }, 900);
  };

  const handleScanThisPhoto = async () => {
    if (!photo || loading) return;
    setError(null);

    // Sample / Demo scan: mark DEMO SAMPLE, do NOT count against weekly quota!
    if (activeSample) {
      setLoading(true);
      window.setTimeout(() => {
        setLoading(false);
        setResult({
          data: activeSample.results[language] || activeSample.results.en,
          photoUrl: photo.dataUrl,
          isDemo: true,
          date: formatToday(),
        });
        window.scrollTo({ top: 0 });
      }, 900);
      return;
    }

    // Real scan: check weekly limit BEFORE sending
    if (!canScan(effectiveId, user.farmer.farmsForFamily)) {
      setUsage(getScanUsage(effectiveId, user.farmer.farmsForFamily));
      return;
    }

    // Offline check
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setError({ message: t.errNoNetwork, code: 'OFFLINE' });
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), SCAN_TIMEOUT_MS);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: photo.base64,
          mimeType: photo.mimeType,
          crop,
          sector: sector.trim() || 'SEC-A1',
          language,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      // Detect preview / static server without serverless /api/scan handler
      if (response.status === 404 && !contentType.includes('application/json')) {
        console.error('[ScanCropScreen] /api/scan returned 404 non-JSON (serverless route unavailable in preview)');
        setError({
          message: t.errPreviewNoApi,
          code: 'API_ROUTE_UNAVAILABLE',
          status: 404,
        });
        return;
      }

      if (!contentType.includes('application/json')) {
        console.error('[ScanCropScreen] Non-JSON response from /api/scan:', response.status, contentType);
        setError({
          message: response.status === 404 ? t.errPreviewNoApi : t.errBadResponse,
          code: response.status === 404 ? 'API_ROUTE_UNAVAILABLE' : 'NON_JSON_RESPONSE',
          status: response.status,
        });
        return;
      }

      const rawText = await response.text();
      let payload: { ok?: boolean; code?: string; message?: string; result?: ScanAnalysisResult };
      try {
        payload = JSON.parse(stripFences(rawText));
      } catch (parseErr) {
        console.error('[ScanCropScreen] Bad JSON from /api/scan:', parseErr, rawText);
        setError({
          message: t.errBadResponse,
          code: 'BAD_JSON',
          status: response.status,
        });
        return;
      }

      if (!response.ok || !payload.ok || !payload.result) {
        console.error('[ScanCropScreen] /api/scan error:', response.status, payload);
        const code = payload.code || 'SERVER_ERROR';
        let message = t.errServerError;
        if (code === 'MISSING_API_KEY' || code === 'API_KEY_INVALID') {
          message = t.errMissingApiKey;
        } else if (code === 'RATE_LIMIT' || response.status === 429) {
          message = t.errRateLimit;
        } else if (code === 'IMAGE_TOO_LARGE' || response.status === 413) {
          message = t.errPhotoTooLarge;
        } else if (code === 'BAD_JSON' || code === 'EMPTY_RESPONSE') {
          message = t.errBadResponse;
        }
        setError({ message, code, status: response.status });
        return;
      }

      const diagnosis = payload.result;

      // Only count valid non-unclear real scans against weekly limit
      let savedScanId: string | undefined;
      let savedDate = formatToday();
      const linkedFrom = getRescanTargetScanId(effectiveId) || undefined;

      if (diagnosis.problem_type !== 'unclear') {
        const nextUsage = recordScan(effectiveId, user.farmer.farmsForFamily);
        setUsage(nextUsage);
        const saved = await saveRealScanResult(effectiveId, {
          cropSelected: crop,
          sector: sector.trim() || 'SEC-A1',
          result: diagnosis,
          fullPhotoDataUrl: photo.dataUrl,
          linkedFromScanId: linkedFrom,
        });
        savedScanId = saved.id;
        savedDate = saved.date;
        if (linkedFrom) {
          setRescanTargetScanId(effectiveId, null);
        }
        onRealScanSaved();
      }

      setResult({
        data: diagnosis,
        photoUrl: photo.dataUrl,
        isDemo: false,
        scanId: savedScanId,
        date: savedDate,
        linkedFromScanId: linkedFrom,
      });
      window.scrollTo({ top: 0 });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        console.error('[ScanCropScreen] Scan timed out after 30s');
        setError({ message: t.scanTimeoutMsg, code: 'TIMEOUT' });
      } else if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        console.error('[ScanCropScreen] Offline error:', err);
        setError({ message: t.errNoNetwork, code: 'OFFLINE' });
      } else {
        console.error('[ScanCropScreen] Network/fetch error:', err);
        setError({ message: t.errNoNetwork, code: 'NETWORK_ERROR' });
      }
    } finally {
      window.clearTimeout(timeoutId);
      abortRef.current = null;
      setLoading(false);
    }
  };

  // Show result screen when an analysis completes
  if (result) {
    return (
      <ScanResultScreen
        t={t}
        language={language}
        userId={effectiveId}
        scanId={result.scanId}
        photoUrl={result.photoUrl}
        sector={sector.trim() || 'SEC-A1'}
        date={result.date}
        result={result.data}
        isDemo={result.isDemo}
        linkedFromScanId={result.linkedFromScanId}
        onScanAnother={() => {
          setResult(null);
          setPhoto(null);
          setActiveSample(null);
          setError(null);
        }}
        onBackToHome={onBackToHome}
        onOpenMixWithResult={onOpenMixWithResult}
        onOpenCropRecordWithResult={onOpenCropRecordWithResult}
        onOpenCodexEntry={onOpenCodexEntry}
        onRecordUpdated={onRealScanSaved}
      />
    );
  }

  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((usage.remaining / Math.max(1, usage.limit)) * 100)),
  );

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-6">
      {/* 1. Title & Back button */}
      <section className="space-y-2">
        <button
          type="button"
          onClick={onBackToHome}
          disabled={loading}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl px-1 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <div>
          <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
            {t.scanPageBefore}
            <span className="text-[#4D7C0F]">{t.scanPageHighlight}</span>
          </h1>
          <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
        </div>
      </section>

      {/* 2. Scan Counter Card (owner only) */}
      {!hideQuota && (
        <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A] tabular-nums leading-snug">
                {formatMessage(t.scanCounterText, {
                  remaining: usage.remaining,
                  limit: usage.limit,
                })}
              </p>
              <p className="text-[18px] text-[#4C5950]">{t.scansResetNote}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#F0F9E4] flex items-center justify-center shrink-0">
              <ScanLine className="h-6 w-6 text-[#4D7C0F]" strokeWidth={1.7} aria-hidden="true" />
            </div>
          </div>

          <div
            role="progressbar"
            aria-valuenow={usage.remaining}
            aria-valuemin={0}
            aria-valuemax={usage.limit}
            className="h-3 w-full rounded-full bg-[#ECEFE9] overflow-hidden"
          >
            <div
              className={`h-full rounded-full transition-all ${
                usage.limitReached
                  ? 'bg-[#991B1B]'
                  : usage.isCriticalWarning
                    ? 'bg-[#B45309]'
                    : 'bg-[#14532D]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {usage.isLowWarning && (
            <p className="text-base font-medium text-[#92400E]">
              {formatMessage(t.scanLowReminder, { remaining: usage.remaining })}
            </p>
          )}
          {usage.isCriticalWarning && (
            <p className="text-base font-bold text-[#991B1B]">
              {formatMessage(t.scanCriticalReminder, { remaining: usage.remaining })}
            </p>
          )}
        </section>
      )}

      {/* Weekly limit reached card */}
      {usage.limitReached && !activeSample && (
        <section className="rounded-3xl bg-[#FEF3E2] border border-[#F2D19A] p-6 space-y-4">
          <h2 className="font-display text-[22px] sm:text-[24px] font-bold text-[#78350F]">
            {t.scanLimitTitle}
          </h2>
          <p className="text-[18px] text-[#78350F] leading-relaxed">
            {t.scanLimitBody}
          </p>
          {!hideQuota && (
            <button
              type="button"
              onClick={onOpenProPlaceholder}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
            >
              {t.learnAboutPro}
            </button>
          )}
        </section>
      )}

      {/* 3. Settings Card: visual crop photo picker + sector input */}
      <section className="rounded-2xl bg-white border border-[#E2E7DF] p-5 space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="scan-crop-select" className="block text-[18px] font-bold text-[#17201A]">
              {t.scanCropLabel}
            </label>
            <select
              id="scan-crop-select"
              value={crop}
              disabled={loading}
              onChange={(e) => setCrop(e.target.value as CropOption)}
              className="min-h-[44px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-base font-semibold text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] disabled:bg-[#ECEFE9]"
            >
              {CROP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {cropLabel(opt)}
                </option>
              ))}
            </select>
          </div>

          <div
            role="radiogroup"
            aria-label={t.scanCropLabel}
            className="grid grid-cols-3 sm:grid-cols-5 gap-2.5"
          >
            {CROP_OPTIONS.map((opt) => {
              const active = crop === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={loading}
                  onClick={() => setCrop(opt)}
                  className={`rounded-2xl border-2 bg-white overflow-hidden text-center transition-all cursor-pointer disabled:opacity-50 ${
                    active
                      ? 'border-[#14532D] bg-[#F0F9E4] shadow-sm'
                      : 'border-[#E2E7DF] hover:border-[#84CC16]'
                  }`}
                >
                  <AppPhoto
                    src={CROP_PHOTOS[opt] || IMAGES.marketProduce}
                    alt=""
                    width={560}
                    height={560}
                    aspectClass="aspect-square"
                    roundedClass="rounded-none"
                    fallbackIcon={Leaf}
                    compactFallback
                  />
                  <span
                    className={`block px-1.5 py-2 text-sm font-bold leading-tight truncate ${
                      active ? 'text-[#14532D]' : 'text-[#17201A]'
                    }`}
                  >
                    {cropLabel(opt)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="scan-sector-input" className="block text-[18px] font-bold text-[#17201A]">
            {t.scanSectorLabel}
          </label>
          <input
            id="scan-sector-input"
            type="text"
            value={sector}
            disabled={loading}
            onChange={(e) => setSector(e.target.value.slice(0, 24))}
            placeholder="SEC-A1"
            className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] disabled:bg-[#ECEFE9]"
          />
        </div>
      </section>

      {/* 4. Photo Area */}
      <section className="relative rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden shadow-sm">
        {photo ? (
          <div className="relative h-[240px] w-full">
            <img
              src={photo.dataUrl}
              alt={activeSample ? cropLabel(activeSample.crop) : t.scanCropLabel}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            {activeSample && (
              <span className="absolute top-3 left-3 rounded-xl bg-[#17201A]/90 px-3 py-1.5 text-sm font-black text-[#A3E635]">
                {t.demoSampleLabel}
              </span>
            )}
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-5">
            <div className="w-full sm:w-48 shrink-0">
              <AppPhoto
                src={IMAGES.scanCrop}
                alt={t.imgScanCrop}
                width={800}
                height={597}
                aspectClass="aspect-[4/3]"
                roundedClass="rounded-2xl"
                fallbackIcon={Leaf}
                fallbackLabel={t.scanCropLabel}
              />
            </div>
            <p className="text-[18px] font-medium text-[#4C5950] text-center sm:text-left leading-relaxed">
              {t.scanPhotoPlaceholder}
            </p>
          </div>
        )}
      </section>

      {/* Loading State Card */}
      {loading && (
        <section
          role="status"
          aria-live="polite"
          className="rounded-3xl bg-[#E8F1EC] border border-[#B6D4C2] p-6 flex items-center gap-4"
        >
          <Loader2
            className="h-8 w-8 text-[#14532D] animate-spin shrink-0"
            aria-hidden="true"
          />
          <p className="font-display text-[22px] font-bold text-[#14532D]">
            {loadingMessages[loadingIdx]}
          </p>
        </section>
      )}

      {/* Error Card */}
      {error && !loading && (
        <section
          role="alert"
          className="rounded-3xl bg-[#FEE2E2]/80 border border-[#F5B5B5] p-5 space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-[18px] font-bold text-[#991B1B] leading-snug">
                {error.message}
              </p>
              <p className="text-xs font-medium text-[#7F1D1D] tabular-nums">
                {error.status ? `HTTP ${error.status} · ` : ''}
                {error.code}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setError(null);
              if (photo) void handleScanThisPhoto();
            }}
            className="min-h-[48px] rounded-xl bg-white border border-[#991B1B]/40 px-5 text-base font-bold text-[#991B1B] hover:bg-[#FEF2F2] cursor-pointer"
          >
            {t.btnTryAgain}
          </button>
        </section>
      )}

      {/* 5. Buttons */}
      <section className="space-y-3">
        {photo && (
          <div className="space-y-2">
            <button
              type="button"
              disabled={loading || (usage.limitReached && !activeSample)}
              onClick={handleScanThisPhoto}
              className="w-full min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:ring-offset-2"
            >
              <ScanLine className="h-6 w-6 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.btnScanThisPhoto}</span>
            </button>
            <div className="text-center">
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setPhoto(null);
                  setActiveSample(null);
                  setError(null);
                }}
                className="min-h-[44px] text-[18px] font-bold text-[#14532D] hover:underline cursor-pointer disabled:opacity-50"
              >
                {t.btnChooseAnother}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={handleOpenCamera}
            className={`min-h-[56px] rounded-2xl px-5 text-[20px] font-bold flex items-center justify-center gap-2.5 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
              photo
                ? 'border-2 border-[#14532D] bg-white text-[#14532D] hover:bg-[#E8F1EC]'
                : 'bg-[#14532D] text-white hover:bg-[#0F3F22]'
            }`}
          >
            <Camera className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.btnLiveCamera}</span>
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={() => uploadInputRef.current?.click()}
            className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[20px] font-bold text-[#14532D] hover:bg-[#E8F1EC] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.btnUploadPhoto}</span>
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleTestScan}
            className="min-h-[56px] rounded-2xl border-2 border-[#C9D2C5] bg-white px-5 text-[20px] font-bold text-[#17201A] hover:bg-[#ECEFE9] flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FlaskConical className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
            <span className="leading-tight">{t.btnTestScan}</span>
          </button>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={uploadInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            void handleFileChosen(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
        />
        <input
          ref={mobileCameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => {
            void handleFileChosen(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
        />
      </section>

      {/* 6. Tips Card */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-[22px] sm:text-[24px] font-bold text-[#17201A]">
          {t.tipsTitle}
        </h2>
        <ul className="space-y-3">
          {[t.tip1, t.tip2, t.tip3].map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-[18px] text-[#17201A]">
              <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D] text-[#A3E635] shrink-0">
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Sample Leaves */}
      <section className="space-y-4">
        <h2 className="font-display text-[28px] sm:text-[32px] font-black tracking-tight text-[#17201A]">
          {t.trySampleTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SAMPLE_LEAVES.map((sample) => {
            const title =
              sample.id === 'maize_nitrogen'
                ? t.sampleMaizeTitle
                : sample.id === 'tomato_blight'
                  ? t.sampleTomatoTitle
                  : t.sampleCocoaTitle;
            const sub =
              sample.id === 'maize_nitrogen'
                ? t.sampleMaizeSub
                : sample.id === 'tomato_blight'
                  ? t.sampleTomatoSub
                  : t.sampleCocoaSub;
            const selected = activeSample?.id === sample.id;

            return (
              <button
                key={sample.id}
                type="button"
                disabled={loading}
                onClick={() => void loadSampleLeaf(sample)}
                className={`text-left rounded-2xl bg-white border-2 overflow-hidden transition-all cursor-pointer disabled:opacity-50 ${
                  selected
                    ? 'border-[#14532D] shadow-sm'
                    : 'border-[#E2E7DF] hover:border-[#14532D]'
                }`}
              >
                <div className="relative">
                  <AppPhoto
                    src={sample.imageUrl}
                    alt={`${title} — ${sub}`}
                    width={800}
                    height={597}
                    aspectClass="aspect-[16/10]"
                    roundedClass="rounded-none"
                    fallbackIcon={Leaf}
                    fallbackLabel={title}
                  />
                  <span className="absolute top-2 left-2 rounded-lg bg-[#17201A]/90 px-2.5 py-1 text-xs font-black text-[#A3E635]">
                    {t.demoSampleLabel}
                  </span>
                </div>
                <div className="p-3.5 space-y-0.5">
                  <p className="font-display text-[22px] font-bold text-[#17201A] leading-tight">
                    {title}
                  </p>
                  <p className="text-[18px] text-[#4C5950] leading-snug">{sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8. Safety Note */}
      <p className="text-base leading-relaxed text-[#4C5950] pt-1">
        {t.footerSafetyNote}
      </p>

      {/* Desktop Camera Stream Modal */}
      {cameraOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.cameraModalTitle}
          className="fixed inset-0 z-50 bg-[#17201A]/80 p-4 flex items-center justify-center"
        >
          <div className="w-full max-w-xl rounded-3xl bg-white overflow-hidden shadow-xl">
            <div className="px-5 py-3.5 border-b border-[#E2E7DF] flex items-center justify-between">
              <h2 className="font-display text-[22px] font-bold text-[#17201A]">
                {t.cameraModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => {
                  stopCameraStream();
                  setCameraOpen(false);
                }}
                aria-label={t.close}
                className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center hover:bg-[#ECEFE9] cursor-pointer"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="relative bg-black aspect-[4/3]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 space-y-3">
              {cameraError ? (
                <p className="text-base font-medium text-[#991B1B]">{cameraError}</p>
              ) : (
                <p className="text-base text-[#4C5950]">{t.cameraAskPerm}</p>
              )}
              <button
                type="button"
                onClick={() => void handleCaptureFromStream()}
                className="w-full min-h-[56px] rounded-2xl bg-[#14532D] text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
              >
                {t.cameraCaptureBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
