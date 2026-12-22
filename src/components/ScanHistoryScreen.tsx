import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Download,
  HelpCircle,
  Layers,
  Leaf,
  List,
  Search,
  Trash2,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { formatMessage, type Translations } from '../lib/i18n';
import {
  buildHistoryCsv,
  computeBioLogStats,
  deleteStoredScan,
  getScanDisplayStatus,
  getScanPhotoFromDb,
  listStoredScans,
  recordRecoveryOutcome,
  setRescanTargetScanId,
  updateStoredScan,
  type RecoveryOutcome,
  type ScanStatusCategory,
  type StoredScanRecord,
} from '../lib/scanStorage';
import { IMAGES } from '../lib/constants';
import { AppPhoto } from './AppPhoto';
import { ConfirmDialog } from './ConfirmDialog';

interface ScanHistoryScreenProps {
  t: Translations;
  userId: string;
  isOwner?: boolean;
  refreshTick?: number;
  onBackToHome: () => void;
  onOpenScan: () => void;
  onOpenSavedScan: (scanId: string) => void;
  onRescanLinked: (scanId: string) => void;
  onDataChanged?: () => void;
}

type StatusFilter =
  | 'all'
  | 'problem'
  | 'treated'
  | 'improving'
  | 'recovered'
  | 'healthy';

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

export function ScanHistoryScreen({
  t,
  userId,
  isOwner = true,
  refreshTick = 0,
  onBackToHome,
  onOpenScan,
  onOpenSavedScan,
  onRescanLinked,
  onDataChanged,
}: ScanHistoryScreenProps) {
  const [records, setRecords] = useState<StoredScanRecord[]>(() => listStoredScans(userId));
  const [viewMode, setViewMode] = useState<'list' | 'sector'>('list');

  // Search & filters
  const [searchQuery, setSearchQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [sectorFilter, setSectorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Inline Mark as treated panel state
  const [treatingScanId, setTreatingScanId] = useState<string | null>(null);
  const [treatDate, setTreatDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [treatProduct, setTreatProduct] = useState('');
  const [treatAmount, setTreatAmount] = useState('');
  const [treatNotes, setTreatNotes] = useState('');

  // Before/After photo URLs cache (for linked rescans)
  const [beforeAfterPhotos, setBeforeAfterPhotos] = useState<Record<string, string>>({});

  // Delete confirmation & notices
  const [pendingDelete, setPendingDelete] = useState<StoredScanRecord | null>(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setRecords(listStoredScans(userId));
  }, [userId, refreshTick]);

  // Preload full photos from IndexedDB for any linked before/after pairs
  useEffect(() => {
    let active = true;
    const neededIds = new Set<string>();
    for (const rec of records) {
      if (rec.linkedFromScanId) {
        neededIds.add(rec.id);
        neededIds.add(rec.linkedFromScanId);
      }
    }
    if (neededIds.size === 0) return;
    void (async () => {
      const next: Record<string, string> = {};
      for (const id of neededIds) {
        const photo = await getScanPhotoFromDb(id);
        if (photo) next[id] = photo;
      }
      if (active && Object.keys(next).length > 0) {
        setBeforeAfterPhotos((prev) => ({ ...prev, ...next }));
      }
    })();
    return () => {
      active = false;
    };
  }, [records]);

  const reload = () => {
    const fresh = listStoredScans(userId);
    setRecords(fresh);
    onDataChanged?.();
  };

  const stats = useMemo(() => computeBioLogStats(records), [records]);

  const cropOptions = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      if (r.crop?.trim()) set.add(r.crop.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const sectorOptions = useMemo(() => {
    const set = new Set<string>();
    records.forEach((r) => {
      set.add((r.sector || 'SEC-A1').trim().toUpperCase());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [records]);

  const recordsById = useMemo(() => {
    const map = new Map<string, StoredScanRecord>();
    records.forEach((r) => map.set(r.id, r));
    return map;
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (q) {
        const hay = `${rec.crop} ${rec.problem} ${rec.sector}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (cropFilter !== 'all' && rec.crop.trim() !== cropFilter) return false;
      const recSector = (rec.sector || 'SEC-A1').trim().toUpperCase();
      if (sectorFilter !== 'all' && recSector !== sectorFilter) return false;

      const status = getScanDisplayStatus(rec);
      if (statusFilter === 'problem' && status !== 'problem' && status !== 'not_improving') {
        return false;
      }
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'problem' &&
        status !== statusFilter
      ) {
        return false;
      }

      const isoDay = (rec.createdAt || '').slice(0, 10);
      if (dateFrom && isoDay && isoDay < dateFrom) return false;
      if (dateTo && isoDay && isoDay > dateTo) return false;

      return true;
    });
  }, [records, searchQuery, cropFilter, sectorFilter, statusFilter, dateFrom, dateTo]);

  const filteredStats = useMemo(
    () => computeBioLogStats(filteredRecords),
    [filteredRecords],
  );

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    cropFilter !== 'all' ||
    sectorFilter !== 'all' ||
    statusFilter !== 'all' ||
    Boolean(dateFrom) ||
    Boolean(dateTo);

  const clearFilters = () => {
    setSearchQuery('');
    setCropFilter('all');
    setSectorFilter('all');
    setStatusFilter('all');
    setDateFrom('');
    setDateTo('');
  };

  const getStatusMeta = (status: ScanStatusCategory) => {
    switch (status) {
      case 'recovered':
        return {
          label: t.histStatusRecovered,
          Icon: CheckCircle2,
          classes: 'bg-[#E8F1EC] text-[#14532D] border-[#B6D4C2]',
        };
      case 'healthy':
        return {
          label: t.histStatusHealthy,
          Icon: CheckCircle2,
          classes: 'bg-[#E8F1EC] text-[#14532D] border-[#B6D4C2]',
        };
      case 'improving':
        return {
          label: t.histStatusImproving,
          Icon: TrendingUp,
          classes: 'bg-[#F0F9E4] text-[#3F6212] border-[#C5E096]',
        };
      case 'treated':
        return {
          label: t.histStatusTreated,
          Icon: ClipboardCheck,
          classes: 'bg-[#FEF3E2] text-[#92400E] border-[#F2D19A]',
        };
      case 'not_improving':
        return {
          label: t.histStatusNotImproving,
          Icon: AlertTriangle,
          classes: 'bg-[#FEE2E2] text-[#991B1B] border-[#F5B5B5]',
        };
      case 'unclear':
        return {
          label: t.histStatusUnclear,
          Icon: HelpCircle,
          classes: 'bg-[#ECEFE9] text-[#3F4A42] border-[#C9D2C5]',
        };
      case 'problem':
      default:
        return {
          label: t.histStatusProblem,
          Icon: XCircle,
          classes: 'bg-[#FEE2E2] text-[#991B1B] border-[#F5B5B5]',
        };
    }
  };

  const confidenceWord = (conf: StoredScanRecord['confidence']) =>
    conf === 'high' ? t.confidenceHigh : conf === 'medium' ? t.confidenceMedium : t.confidenceLow;

  const openTreatForm = (rec: StoredScanRecord) => {
    if (treatingScanId === rec.id) {
      setTreatingScanId(null);
      return;
    }
    setTreatingScanId(rec.id);
    setTreatDate(rec.treated?.date || new Date().toISOString().slice(0, 10));
    setTreatProduct(rec.treated?.product || rec.remedies?.[0]?.active_ingredient || '');
    setTreatAmount(rec.treated?.amount || '');
    setTreatNotes(rec.treated?.notes || '');
  };

  const handleSaveTreated = (e: React.FormEvent, rec: StoredScanRecord) => {
    e.preventDefault();
    updateStoredScan(userId, rec.id, {
      treated: {
        date: treatDate,
        product: treatProduct.trim() || undefined,
        amount: treatAmount.trim() || undefined,
        notes: treatNotes.trim(),
      },
    });
    setTreatingScanId(null);
    setNotice(t.resTreatedSaved);
    reload();
  };

  const handleRescan = (scanId: string) => {
    setRescanTargetScanId(userId, scanId);
    onRescanLinked(scanId);
  };

  const handleSetOutcome = (rec: StoredScanRecord, outcome: RecoveryOutcome) => {
    recordRecoveryOutcome(userId, rec.id, outcome, rec.linkedFromScanId);
    setNotice(t.histOutcomeSaved);
    reload();
  };

  const handleExportCsv = () => {
    const csv = buildHistoryCsv(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bee-scan-history-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setNotice(t.histExportDone);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    await deleteStoredScan(userId, pendingDelete.id);
    setPendingDelete(null);
    setNotice(t.histDeletedToast);
    reload();
  };

  const renderScanCard = (rec: StoredScanRecord) => {
    const status = getScanDisplayStatus(rec);
    const statusMeta = getStatusMeta(status);
    const StatusIcon = statusMeta.Icon;
    const isProblemOrTreated =
      rec.problemType !== 'healthy' && rec.problemType !== 'unclear';
    const parentScan = rec.linkedFromScanId
      ? recordsById.get(rec.linkedFromScanId) ?? null
      : null;

    return (
      <article
        key={rec.id}
        className="rounded-3xl bg-white border border-[#E2E7DF] p-4 sm:p-5 space-y-4"
      >
        {/* Main clickable summary opening full Scan Result screen */}
        <button
          type="button"
          onClick={() => onOpenSavedScan(rec.id)}
          className="w-full text-left flex items-start gap-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-2xl"
          aria-label={`${t.histOpenResult}: ${rec.crop} — ${rec.problem}`}
        >
          <div className="w-20 sm:w-24 shrink-0">
            <AppPhoto
              src={rec.photoUrl || IMAGES.sampleMaize}
              alt={rec.crop}
              width={400}
              height={400}
              aspectClass="aspect-square"
              roundedClass="rounded-2xl"
              fallbackIcon={Leaf}
              compactFallback
            />
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-sm font-bold ${statusMeta.classes}`}
              >
                <StatusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{statusMeta.label}</span>
              </span>
              <span className="text-sm font-medium text-[#4C5950]">
                {t.resultConfidenceLabel}: {confidenceWord(rec.confidence)}
              </span>
            </div>

            <h3 className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A] group-hover:text-[#14532D] leading-tight break-words">
              {rec.crop} — {rec.problem}
            </h3>

            <p className="text-base text-[#4C5950] tabular-nums">
              {rec.date} · {t.resultSectorLabel} {rec.sector || 'SEC-A1'}
            </p>
          </div>
        </button>

        {/* Saved treatment details summary */}
        {rec.treated && (
          <div className="rounded-2xl bg-[#F5F6F4] p-3.5 text-base text-[#17201A] space-y-1">
            <p className="font-bold text-[#14532D]">
              {t.histStatusTreated}: {rec.treated.date}
            </p>
            {(rec.treated.product || rec.treated.amount) && (
              <p>
                {rec.treated.product ? `${rec.treated.product}` : ''}
                {rec.treated.product && rec.treated.amount ? ' · ' : ''}
                {rec.treated.amount ? `${rec.treated.amount}` : ''}
              </p>
            )}
            {rec.treated.notes && (
              <p className="text-[#4C5950]">{rec.treated.notes}</p>
            )}
          </div>
        )}

        {/* Before and after card when linked to an earlier scan */}
        {parentScan && (
          <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 space-y-3">
            <p className="font-display text-[20px] font-bold text-[#17201A]">
              {t.histBeforeAfterTitle}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                {beforeAfterPhotos[parentScan.id] || parentScan.photoUrl ? (
                  <img
                    src={beforeAfterPhotos[parentScan.id] || parentScan.photoUrl}
                    alt={t.histBeforeLabel}
                    referrerPolicy="no-referrer"
                    className="w-full h-28 sm:h-36 rounded-xl object-cover border border-[#D9EDB8]"
                  />
                ) : (
                  <div className="w-full h-28 sm:h-36 rounded-xl bg-white flex items-center justify-center border border-[#D9EDB8]">
                    <Leaf className="h-7 w-7 text-[#4D7C0F]" aria-hidden="true" />
                  </div>
                )}
                <p className="text-sm font-bold text-[#17201A]">
                  {t.histBeforeLabel} · {parentScan.date}
                </p>
              </div>
              <div className="space-y-1.5">
                {beforeAfterPhotos[rec.id] || rec.photoUrl ? (
                  <img
                    src={beforeAfterPhotos[rec.id] || rec.photoUrl}
                    alt={t.histAfterLabel}
                    referrerPolicy="no-referrer"
                    className="w-full h-28 sm:h-36 rounded-xl object-cover border border-[#D9EDB8]"
                  />
                ) : (
                  <div className="w-full h-28 sm:h-36 rounded-xl bg-white flex items-center justify-center border border-[#D9EDB8]">
                    <Leaf className="h-7 w-7 text-[#4D7C0F]" aria-hidden="true" />
                  </div>
                )}
                <p className="text-sm font-bold text-[#17201A]">
                  {t.histAfterLabel} · {rec.date}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-base font-bold text-[#17201A]">{t.histChooseOutcome}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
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
                    aria-pressed={rec.recoveryOutcome === opt.id}
                    onClick={() => handleSetOutcome(rec, opt.id)}
                    className={`min-h-[48px] rounded-xl border-2 px-3 text-base font-bold cursor-pointer transition-colors ${
                      rec.recoveryOutcome === opt.id
                        ? 'border-[#14532D] bg-[#14532D] text-white'
                        : 'border-[#C9D2C5] bg-white text-[#17201A] hover:border-[#14532D]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Action row: Mark as treated, Rescan to check, Delete */}
        <div className="flex flex-wrap gap-2.5 pt-1 border-t border-[#ECEFE9]">
          {isProblemOrTreated && (
            <button
              type="button"
              onClick={() => openTreatForm(rec)}
              className="min-h-[48px] rounded-xl border-2 border-[#14532D] bg-white px-4 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.resMarkTreatedBtn}</span>
            </button>
          )}

          {isProblemOrTreated && (
            <button
              type="button"
              onClick={() => handleRescan(rec.id)}
              className="min-h-[48px] rounded-xl bg-[#14532D] px-4 text-base font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
            >
              <CalendarClock className="h-4 w-4 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.histRescanToCheck}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPendingDelete(rec)}
            className="min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-base font-bold text-[#991B1B] hover:bg-[#FEE2E2]/60 inline-flex items-center gap-2 cursor-pointer ml-auto"
          >
            <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.histDeleteBtn}</span>
          </button>
        </div>

        {/* Inline Mark as treated form (date, product, amount used, notes) */}
        {treatingScanId === rec.id && (
          <form
            onSubmit={(e) => handleSaveTreated(e, rec)}
            className="rounded-2xl bg-[#F5F6F4] border border-[#E2E7DF] p-4 space-y-3"
          >
            <p className="font-display text-[20px] font-bold text-[#17201A]">
              {t.resTreatedTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-base font-bold text-[#17201A]">
                  {t.resTreatedDateLabel}
                </label>
                <input
                  type="date"
                  required
                  value={treatDate}
                  onChange={(e) => setTreatDate(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-base font-bold text-[#17201A]">
                  {t.histTreatedProductLabel}
                </label>
                <input
                  type="text"
                  value={treatProduct}
                  onChange={(e) => setTreatProduct(e.target.value.slice(0, 80))}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="block text-base font-bold text-[#17201A]">
                {t.histTreatedAmountLabel}
              </label>
              <input
                type="text"
                value={treatAmount}
                onChange={(e) => setTreatAmount(e.target.value.slice(0, 80))}
                className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-base font-bold text-[#17201A]">
                {t.resTreatedNotesLabel}
              </label>
              <textarea
                rows={2}
                value={treatNotes}
                onChange={(e) => setTreatNotes(e.target.value.slice(0, 300))}
                className="w-full rounded-xl border border-[#C9D2C5] bg-white px-3 py-2 text-[18px] text-[#17201A]"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
            >
              {t.resTreatedSave}
            </button>
          </form>
        )}
      </article>
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6 pb-8">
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

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
              {t.histTitleBefore}
              <span className="text-[#4D7C0F]">{t.histTitleHighlight}</span>
            </h1>
            <div className="mt-2 h-1.5 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
            <p className="mt-3 text-[18px] text-[#4C5950] leading-relaxed">
              {t.histSubtitle}
            </p>
          </div>

          {isOwner && records.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.histExportBtn}</span>
            </button>
          )}
        </div>
      </section>

      {notice && (
        <p
          role="status"
          className="rounded-2xl bg-[#E8F1EC] border border-[#B6D4C2] px-4 py-3 text-[18px] font-bold text-[#14532D]"
        >
          {notice}
        </p>
      )}

      {/* 1. Three summary cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-1">
          <p className="text-[18px] font-medium text-[#4C5950]">{t.histTotalScans}</p>
          <p className="font-display text-[32px] font-black text-[#17201A] tabular-nums">
            {stats.totalScans}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-1">
          <p className="text-[18px] font-medium text-[#4C5950]">{t.histActiveProblems}</p>
          <p className="font-display text-[32px] font-black text-[#991B1B] tabular-nums">
            {stats.activeProblems}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-1">
          <p className="text-[18px] font-medium text-[#4C5950]">{t.histRecovered}</p>
          <p className="font-display text-[32px] font-black text-[#14532D] tabular-nums">
            {stats.recoveredCount}
          </p>
        </div>
      </section>

      {/* Recovery rate card */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SectionHeading title={t.histRecoveryRateTitle} />
          <span className="font-display text-[30px] font-black text-[#14532D] tabular-nums">
            {stats.recoveryRatePercent}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={stats.recoveryRatePercent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-3 w-full rounded-full bg-[#ECEFE9] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#14532D] transition-all"
            style={{ width: `${stats.recoveryRatePercent}%` }}
          />
        </div>

        <p className="text-[18px] text-[#4C5950]">
          {stats.treatedTotal > 0
            ? formatMessage(t.histRecoveryRateDesc, {
                recovered: stats.recoveredCount,
                treated: stats.treatedTotal,
              })
            : t.histNoTreatedYet}
        </p>
      </section>

      {/* Empty state */}
      {records.length === 0 ? (
        <section className="rounded-2xl bg-white border border-[#E2E7DF] overflow-hidden shadow-sm text-center space-y-5 pb-7">
          <div className="mx-auto max-w-md pt-6 px-6">
            <AppPhoto
              src={IMAGES.farmField}
              alt={t.imgFarmField}
              width={800}
              height={500}
              aspectClass="aspect-[16/10]"
              roundedClass="rounded-2xl"
              fallbackIcon={Leaf}
              fallbackLabel={t.histEmptyTitle}
            />
          </div>
          <p className="font-display text-[24px] font-bold text-[#17201A] px-6">
            {t.histEmptyTitle}
          </p>
          <div>
            <button
              type="button"
              onClick={onOpenScan}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-7 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Camera className="h-5 w-5 shrink-0 text-[#A3E635]" aria-hidden="true" />
              <span>{t.featScanTitle}</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Search & filters */}
          <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="hist-search" className="block text-[18px] font-bold text-[#17201A]">
                {t.histSearchLabel}
              </label>
              <div className="relative">
                <Search
                  className="h-5 w-5 text-[#4C5950] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hist-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.histSearchPlaceholder}
                  className="w-full min-h-[52px] rounded-xl border border-[#C9D2C5] bg-white pl-12 pr-4 text-[18px] text-[#17201A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label htmlFor="hist-filter-crop" className="block text-base font-bold text-[#17201A]">
                  {t.histFilterCrop}
                </label>
                <select
                  id="hist-filter-crop"
                  value={cropFilter}
                  onChange={(e) => setCropFilter(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                >
                  <option value="all">{t.histAllCrops}</option>
                  {cropOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="hist-filter-sector" className="block text-base font-bold text-[#17201A]">
                  {t.histFilterSector}
                </label>
                <select
                  id="hist-filter-sector"
                  value={sectorFilter}
                  onChange={(e) => setSectorFilter(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                >
                  <option value="all">{t.histAllSectors}</option>
                  {sectorOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="hist-filter-status" className="block text-base font-bold text-[#17201A]">
                  {t.histFilterStatus}
                </label>
                <select
                  id="hist-filter-status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                >
                  <option value="all">{t.histAllStatuses}</option>
                  <option value="problem">{t.histStatusProblem}</option>
                  <option value="treated">{t.histStatusTreated}</option>
                  <option value="improving">{t.histStatusImproving}</option>
                  <option value="recovered">{t.histStatusRecovered}</option>
                  <option value="healthy">{t.histStatusHealthy}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="hist-date-from" className="block text-base font-bold text-[#17201A]">
                  {t.histFilterFrom}
                </label>
                <input
                  id="hist-date-from"
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="hist-date-to" className="block text-base font-bold text-[#17201A]">
                  {t.histFilterTo}
                </label>
                <input
                  id="hist-date-to"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-3 text-[18px] text-[#17201A]"
                />
              </div>
            </div>

            {hasActiveFilters && (
              <div>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[44px] text-base font-bold text-[#14532D] hover:underline cursor-pointer"
                >
                  {t.histClearFilters}
                </button>
              </div>
            )}
          </section>

          {/* List vs Sector View toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`min-h-[52px] rounded-2xl border-2 px-5 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer ${
                viewMode === 'list'
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#17201A]'
              }`}
            >
              <List className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.histViewList}</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('sector')}
              aria-pressed={viewMode === 'sector'}
              className={`min-h-[52px] rounded-2xl border-2 px-5 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer ${
                viewMode === 'sector'
                  ? 'border-[#14532D] bg-[#14532D] text-white'
                  : 'border-[#C9D2C5] bg-white text-[#17201A]'
              }`}
            >
              <Layers className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.histViewSector}</span>
            </button>
          </div>

          {filteredRecords.length === 0 ? (
            <section className="rounded-3xl bg-white border border-[#E2E7DF] p-6 text-center space-y-3">
              <p className="text-[18px] text-[#4C5950]">{t.histNoMatches}</p>
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-[48px] rounded-xl border border-[#14532D] bg-white px-5 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
              >
                {t.histClearFilters}
              </button>
            </section>
          ) : viewMode === 'list' ? (
            <section className="space-y-4">
              {filteredRecords.map(renderScanCard)}
            </section>
          ) : (
            /* Sector grouped view with icons and words (not colour alone) */
            <section className="space-y-5">
              {filteredStats.sectorGroups.map((group) => (
                <div key={group.sector} className="space-y-3">
                  <div className="rounded-2xl bg-white border border-[#E2E7DF] p-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-[22px] font-black text-[#17201A]">
                        {t.resultSectorLabel} {group.sector}
                      </h2>
                      <span className="text-base font-bold text-[#4C5950]">
                        {formatMessage(t.histSectorCountScans, { count: group.totalScans })}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 text-base font-bold">
                      <span className="inline-flex items-center gap-1.5 text-[#991B1B]">
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {group.activeProblems} {t.histStatusProblem}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#92400E]">
                        <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {group.treated} {t.histStatusTreated}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#14532D]">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>
                          {group.recovered} {t.histStatusRecovered}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3 pl-0 sm:pl-3">
                    {group.scans.map(renderScanCard)}
                  </div>
                </div>
              ))}
            </section>
          )}
        </>
      )}

      {/* Always-free note */}
      <p className="text-base text-[#4C5950]">{t.histFreeNote}</p>

      {/* Delete confirmation dialog */}
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={t.histDeleteTitle}
        body={t.histDeleteBody}
        confirmLabel={t.histDeleteBtn}
        cancelLabel={t.cancel}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
