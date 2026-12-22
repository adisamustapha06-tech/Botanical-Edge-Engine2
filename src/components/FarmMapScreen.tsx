import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Camera,
  CheckCircle2,
  ClipboardList,
  Clock,
  Copy,
  Crown,
  FolderKanban,
  List,
  LocateFixed,
  Map as MapIcon,
  MessageCircle,
  PauseCircle,
  Pencil,
  Plus,
  Sprout,
  Trash2,
  Volume2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { Language } from '../lib/constants';
import {
  AREA_UNITS,
  FARM_MAP_YIELD_NOTICE,
  type AreaUnit,
} from '../lib/farmMapConfig';
import {
  SECTOR_SHAPES,
  addMapSector,
  buildCropSummaries,
  buildFarmMapSummary,
  canAddOwnMapSector,
  countOwnMapSectors,
  deleteMapSector,
  deleteSampleMapData,
  enrichSectors,
  filterSectorsForTeam,
  hasSampleMapData,
  listMapSectors,
  loadSavedFarmGps,
  maybeSeedSampleMapData,
  saveFarmGps,
  seedSampleMapData,
  sqmToHectares,
  updateMapSector,
  type FarmGpsCoords,
  type SectorEnriched,
  type SectorShape,
  type SectorStatus,
  type SectorWaterSource,
} from '../lib/farmMapStore';
import { formatMessage, type Translations } from '../lib/i18n';
import { formatNaira, speakShopText } from '../lib/marketplaceStore';
import { getLastScanSettings, saveLastScanSettings } from '../lib/scanStorage';
import { getTeamMembers, type TeamSession } from '../lib/teamService';
import { ConfirmDialog } from './ConfirmDialog';

type MapTab = 'map' | 'sectors' | 'crops' | 'summary';

interface FarmMapScreenProps {
  t: Translations;
  language: Language;
  ownerId: string;
  teamSession: TeamSession | null;
  onBackToHome: () => void;
  onOpenScanSector: () => void;
  onOpenCropRecord: () => void;
  onOpenFarmRecords: () => void;
  onNotify?: (message: string) => void;
}

const STATUS_STYLE: Record<
  SectorStatus,
  { fill: string; stroke: string; badgeBg: string; text: string; icon: typeof CheckCircle2; sym: string }
> = {
  healthy: {
    fill: '#DCFCE7',
    stroke: '#166534',
    badgeBg: 'bg-[#DCFCE7] border-[#166534] text-[#14532D]',
    text: '#14532D',
    icon: CheckCircle2,
    sym: '✓',
  },
  needs_attention: {
    fill: '#FEF3C7',
    stroke: '#B45309',
    badgeBg: 'bg-[#FEF3C7] border-[#B45309] text-[#78350F]',
    text: '#78350F',
    icon: Clock,
    sym: '!',
  },
  problem_found: {
    fill: '#FEE2E2',
    stroke: '#991B1B',
    badgeBg: 'bg-[#FEE2E2] border-[#991B1B] text-[#7F1D1D]',
    text: '#7F1D1D',
    icon: AlertTriangle,
    sym: '▲',
  },
  harvest_soon: {
    fill: '#ECFCCB',
    stroke: '#4D7C0F',
    badgeBg: 'bg-[#ECFCCB] border-[#4D7C0F] text-[#365314]',
    text: '#365314',
    icon: Sprout,
    sym: '★',
  },
  resting: {
    fill: '#ECEFE9',
    stroke: '#4C5950',
    badgeBg: 'bg-[#ECEFE9] border-[#6B776F] text-[#374151]',
    text: '#374151',
    icon: PauseCircle,
    sym: '○',
  },
};

export function FarmMapScreen({
  t,
  language,
  ownerId,
  teamSession,
  onBackToHome,
  onOpenScanSector,
  onOpenCropRecord,
  onOpenFarmRecords,
  onNotify,
}: FarmMapScreenProps) {
  const isWorker = teamSession?.role === 'worker';
  const canManageSectors = !teamSession || teamSession.role === 'manager';

  const [tab, setTab] = useState<MapTab>('map');
  const [rawSectors, setRawSectors] = useState(() => listMapSectors(ownerId));
  const [selectedSectorId, setSelectedSectorId] = useState<string | null>(null);
  const [listViewMode, setListViewMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [showProModal, setShowProModal] = useState(false);

  // GPS
  const [gps, setGps] = useState<FarmGpsCoords | null>(() => loadSavedFarmGps(ownerId));
  const [gpsNotice, setGpsNotice] = useState('');
  const [gpsBusy, setGpsBusy] = useState(false);

  // Sector Form
  const [showForm, setShowForm] = useState(false);
  const [editingSectorId, setEditingSectorId] = useState<string | null>(null);
  const [fName, setFName] = useState('');
  const [fAreaValue, setFAreaValue] = useState('1');
  const [fAreaUnit, setFAreaUnit] = useState<AreaUnit>('plots');
  const [fShape, setFShape] = useState<SectorShape>('rectangle');
  const [fCrop, setFCrop] = useState('');
  const [fPlanting, setFPlanting] = useState('');
  const [fHarvest, setFHarvest] = useState('');
  const [fSoil, setFSoil] = useState('');
  const [fWater, setFWater] = useState<SectorWaterSource>('rain_fed');
  const [fWorkers, setFWorkers] = useState<string[]>([]);
  const [formError, setFormError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<SectorEnriched | null>(null);

  const workerMembers = useMemo(() => {
    if (teamSession) return [];
    return getTeamMembers(ownerId).filter((m) => m.role === 'worker');
  }, [ownerId, teamSession]);

  const reload = () => {
    setRawSectors(listMapSectors(ownerId));
  };

  useEffect(() => {
    maybeSeedSampleMapData(ownerId);
    reload();
    setGps(loadSavedFarmGps(ownerId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ownerId]);

  const visibleRawSectors = useMemo(
    () => filterSectorsForTeam(rawSectors, teamSession),
    [rawSectors, teamSession],
  );

  const sectors = useMemo(
    () => enrichSectors(ownerId, visibleRawSectors),
    [ownerId, visibleRawSectors],
  );

  const selectedSector = useMemo(
    () => sectors.find((s) => s.id === selectedSectorId) ?? null,
    [sectors, selectedSectorId],
  );

  const hasSample = useMemo(
    () => hasSampleMapData(ownerId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ownerId, rawSectors],
  );

  const ownCount = useMemo(
    () => countOwnMapSectors(ownerId),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ownerId, rawSectors],
  );

  const canAddOwn = canManageSectors && canAddOwnMapSector(ownerId, false);
  const cropSummaries = useMemo(() => buildCropSummaries(sectors), [sectors]);
  const summary = useMemo(() => buildFarmMapSummary(ownerId, sectors), [ownerId, sectors]);

  const notify = (msg: string) => onNotify?.(msg);

  const statusLabel = (s: SectorStatus): string => {
    switch (s) {
      case 'healthy':
        return t.fmStatusHealthy;
      case 'needs_attention':
        return t.fmStatusAttention;
      case 'problem_found':
        return t.fmStatusProblem;
      case 'harvest_soon':
        return t.fmStatusHarvestSoon;
      case 'resting':
        return t.fmStatusResting;
    }
  };

  const stageLabel = (key: SectorEnriched['estimatedStageKey']): string => {
    switch (key) {
      case 'resting':
        return t.fmStageResting;
      case 'unknown':
        return t.fmStageUnknown;
      case 'land_prep':
        return t.fmStageLandPrep;
      case 'seedling':
        return t.fmStageSeedling;
      case 'vegetative':
        return t.fmStageVegetative;
      case 'flowering':
        return t.fmStageFlowering;
      case 'harvest_ready':
        return t.fmStageHarvestReady;
    }
  };

  const unitLabel = (u: AreaUnit): string => {
    switch (u) {
      case 'sqm':
        return t.fmUnitSqm;
      case 'plots':
        return t.fmUnitPlots;
      case 'acres':
        return t.fmUnitAcres;
      case 'hectares':
        return t.fmUnitHectares;
    }
  };

  const shapeLabel = (sh: SectorShape): string => {
    switch (sh) {
      case 'rectangle':
        return t.fmShapeRect;
      case 'square':
        return t.fmShapeSquare;
      case 'wide':
        return t.fmShapeWide;
      case 'tall':
        return t.fmShapeTall;
      case 'l_shape':
        return t.fmShapeL;
    }
  };

  // Proportional SVG layout rows (pure offline SVG, no external tiles)
  const svgLayout = useMemo(() => {
    const viewW = 640;
    const pad = 16;
    const gap = 12;
    if (sectors.length === 0) return { blocks: [], height: 180, width: viewW };

    const cols = sectors.length <= 2 ? sectors.length : 2;
    const rows: SectorEnriched[][] = [];
    for (let i = 0; i < sectors.length; i += cols) {
      rows.push(sectors.slice(i, i + cols));
    }

    const totalArea = Math.max(1, sectors.reduce((sum, s) => sum + Math.max(100, s.areaSqm), 0));
    const blocks: Array<{
      sector: SectorEnriched;
      x: number;
      y: number;
      w: number;
      h: number;
    }> = [];

    let curY = pad;
    const innerW = viewW - pad * 2;
    for (const row of rows) {
      const rowArea = row.reduce((sum, s) => sum + Math.max(100, s.areaSqm), 0);
      const rowH = Math.max(124, Math.min(200, Math.round(120 + (rowArea / totalArea) * 140)));
      const rowInnerW = innerW - gap * (row.length - 1);
      let curX = pad;

      row.forEach((sec, idx) => {
        const share = Math.max(0.28, Math.max(100, sec.areaSqm) / rowArea);
        const rawW =
          idx === row.length - 1
            ? viewW - pad - curX
            : Math.min(rowInnerW - 140, Math.max(140, Math.round(rowInnerW * share)));
        blocks.push({ sector: sec, x: curX, y: curY, w: rawW, h: rowH });
        curX += rawW + gap;
      });
      curY += rowH + gap;
    }

    return { blocks, height: curY - gap + pad, width: viewW };
  }, [sectors]);

  const handleMarkGps = () => {
    setGpsNotice('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsNotice(t.fmGpsUnavailable);
      return;
    }
    setGpsBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords: FarmGpsCoords = {
          latitude: Number(pos.coords.latitude.toFixed(6)),
          longitude: Number(pos.coords.longitude.toFixed(6)),
          accuracyMeters: pos.coords.accuracy ? Math.round(pos.coords.accuracy) : null,
          savedAt: new Date().toISOString().slice(0, 10),
        };
        saveFarmGps(ownerId, coords);
        setGps(coords);
        setGpsBusy(false);
        notify(t.fmGpsSaved);
      },
      (err) => {
        setGpsBusy(false);
        setGpsNotice(err.code === err.PERMISSION_DENIED ? t.fmGpsDenied : t.fmGpsUnavailable);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  };

  const handleCopyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(msg);
    } catch {
      notify(msg);
    }
  };

  const openAddForm = () => {
    if (!canAddOwn) {
      setShowProModal(true);
      return;
    }
    setEditingSectorId(null);
    setFName('');
    setFAreaValue('1');
    setFAreaUnit('plots');
    setFShape('rectangle');
    setFCrop('');
    setFPlanting('');
    setFHarvest('');
    setFSoil('');
    setFWater('rain_fed');
    setFWorkers([]);
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (s: SectorEnriched) => {
    setEditingSectorId(s.id);
    setFName(s.name);
    setFAreaValue(String(s.areaValue));
    setFAreaUnit(s.areaUnit);
    setFShape(s.shape);
    setFCrop(s.crop);
    setFPlanting(s.plantingDate);
    setFHarvest(s.expectedHarvestDate);
    setFSoil(s.soilNote);
    setFWater(s.waterSource);
    setFWorkers(s.assignedWorkerIds || []);
    setFormError('');
    setTab('sectors');
    setShowForm(true);
  };

  const handleSaveSector = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!fName.trim()) {
      setFormError(t.fmSectorName);
      return;
    }
    const payload = {
      name: fName.trim(),
      areaValue: Math.max(0.01, Number(fAreaValue) || 1),
      areaUnit: fAreaUnit,
      shape: fShape,
      crop: fCrop.trim(),
      plantingDate: fPlanting,
      expectedHarvestDate: fHarvest,
      soilNote: fSoil.trim(),
      waterSource: fWater,
      assignedWorkerIds: fWorkers,
      isSample: false,
    };

    if (editingSectorId) {
      const updated = updateMapSector(ownerId, editingSectorId, payload);
      if (updated) {
        reload();
        setShowForm(false);
        setEditingSectorId(null);
        notify(t.fmSectorSaved);
      }
      return;
    }

    const res = addMapSector(ownerId, payload, false);
    if (!res.ok) {
      if (res.reason === 'limit_reached') {
        setFormError(t.fmOwnLimitReached);
        setShowProModal(true);
      } else {
        setFormError(t.fmSectorName);
      }
      return;
    }
    reload();
    setShowForm(false);
    notify(t.fmSectorSaved);
  };

  const handleScanSector = (sector: SectorEnriched) => {
    const prev = getLastScanSettings(ownerId);
    saveLastScanSettings(ownerId, {
      crop: prev.crop,
      sector: sector.name,
    });
    onOpenScanSector();
  };

  const shareSummaryText = useMemo(() => {
    const lines = [
      `BEE ${t.fmTitleBefore}${t.fmTitleHighlight}`,
      `${t.fmSumTotalArea}: ${summary.totalAreaHa} ha (${summary.totalAreaSqm} m²)`,
      `${t.fmSumSectors}: ${summary.sectorCount}`,
      `${t.fmSumCrops}: ${summary.cropCount}`,
      `${t.fmSumAttention}: ${summary.attentionCount}`,
      `${t.fmSumNextHarvest}: ${summary.nextHarvest ? `${summary.nextHarvest.crop} (${summary.nextHarvest.sectorName}) — ${summary.nextHarvest.date}` : t.fmSectorNone}`,
      `${t.fmSumTreatments}: ${summary.treatmentsCount}`,
      `${t.fmSumSpent}: ${formatNaira(summary.moneySpentNaira)}`,
      `${t.fmSumEarned}: ${formatNaira(summary.moneyEarnedNaira)}`,
    ];
    if (gps) {
      lines.push(`GPS: ${gps.latitude}, ${gps.longitude}`);
    }
    return lines.join('\n');
  }, [t, summary, gps]);

  const maxCropHa = Math.max(0.01, ...cropSummaries.map((c) => c.totalHa));

  const tabs: Array<{ id: MapTab; label: string; icon: typeof MapIcon }> = [
    { id: 'map', label: t.fmTabMap, icon: MapIcon },
    { id: 'sectors', label: t.fmTabSectors, icon: ClipboardList },
    { id: 'crops', label: t.fmTabCrops, icon: Sprout },
    { id: 'summary', label: t.fmTabSummary, icon: BarChart3 },
  ];

  const speakSector = (s: SectorEnriched) => {
    const text = `${s.name}. ${statusLabel(s.status)}. ${t.fmSectorCrop}: ${s.crop || t.fmStatusResting}. ${t.fmSectorArea}: ${s.areaValue} ${unitLabel(s.areaUnit)}. ${t.fmSectorStage}: ${stageLabel(s.estimatedStageKey)}. ${s.lastScanText ? `${t.fmSectorLastScan}: ${s.lastScanText}.` : ''} ${s.lastTreatmentText ? `${t.fmSectorLastTreatment}: ${s.lastTreatmentText}.` : ''}`;
    speakShopText(text, language);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[48px] inline-flex items-center gap-2 rounded-xl px-3 -ml-3 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
        >
          <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          <span>{t.fmBack}</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17201A]">
            {t.fmTitleBefore}
            <span className="text-[#4D7C0F]">{t.fmTitleHighlight}</span>
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#4D7C0F] bg-[#ECFCCB] px-3 py-1 text-base font-extrabold text-[#365314]">
            <Crown className="h-5 w-5" aria-hidden="true" />
            <span>{t.fmProBadge}</span>
          </span>
        </div>
        <div aria-hidden="true" className="h-1.5 w-16 rounded-full bg-[#84CC16]" />
        <p className="text-[18px] text-[#4C5950]">{t.fmSubtitle}</p>
      </div>

      {/* PRO Preview Banner */}
      <section className="rounded-2xl border border-[#84CC16] bg-[#F5F9F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[18px] font-semibold text-[#17201A]">{t.fmPreviewBanner}</p>
        <button
          type="button"
          onClick={() => setShowProModal(true)}
          className="min-h-[56px] shrink-0 rounded-xl bg-[#14532D] hover:bg-[#0F3F22] px-5 text-[18px] font-bold text-white cursor-pointer"
        >
          {t.fmWhatProGives}
        </button>
      </section>

      {/* Worker role banner */}
      {isWorker && (
        <div className="rounded-2xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 text-[18px] font-bold text-[#14532D]">
          {t.fmWorkerOnlyAssigned}
        </div>
      )}

      {/* 4 Tabs fitting a phone without sideways scrolling */}
      <div
        role="tablist"
        aria-label="Farm map sections"
        className="grid grid-cols-4 gap-1.5 rounded-2xl border border-[#DCE3D8] bg-white p-1.5"
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`min-h-[58px] flex flex-col items-center justify-center gap-1 rounded-xl px-1 text-[13px] sm:text-[16px] font-bold leading-tight cursor-pointer transition-colors ${
                active ? 'bg-[#14532D] text-white' : 'text-[#4C5950] hover:bg-[#F5F6F4]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sample data banner (one-tap delete) */}
      {hasSample && !isWorker && (
        <div className="rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-block rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2.5 py-0.5 text-sm font-extrabold text-[#92400E]">
              {t.fmSampleBadge}
            </span>
            <p className="text-[18px] text-[#78350F] font-semibold">{t.fmSampleBanner}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              deleteSampleMapData(ownerId);
              setSelectedSectorId(null);
              reload();
              notify(t.fmSampleRemovedToast);
            }}
            className="min-h-[52px] shrink-0 rounded-xl border-2 border-[#B45309] bg-white px-4 text-[18px] font-bold text-[#92400E] cursor-pointer"
          >
            {t.fmRemoveSample}
          </button>
        </div>
      )}

      {/* ---------------- TAB 1: MAP ---------------- */}
      {tab === 'map' && (
        <div className="space-y-5">
          {/* Controls: Zoom + List/Map toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setListViewMode((v) => !v)}
              aria-pressed={listViewMode}
              className="min-h-[56px] inline-flex items-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
            >
              {listViewMode ? (
                <>
                  <MapIcon className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmMapViewToggle}</span>
                </>
              ) : (
                <>
                  <List className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmListViewToggle}</span>
                </>
              )}
            </button>

            {!listViewMode && (
              <>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.8, Math.round((z + 0.2) * 10) / 10))}
                  aria-label={t.fmZoomIn}
                  className="min-h-[56px] inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] font-bold text-[#17201A] cursor-pointer"
                >
                  <ZoomIn className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmZoomIn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.8, Math.round((z - 0.2) * 10) / 10))}
                  aria-label={t.fmZoomOut}
                  className="min-h-[56px] inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] font-bold text-[#17201A] cursor-pointer"
                >
                  <ZoomOut className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmZoomOut}</span>
                </button>
              </>
            )}
          </div>

          {sectors.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-6 text-center space-y-4">
              <p className="text-[18px] text-[#4C5950]">
                {isWorker ? t.fmNoAssignedSectors : t.fmNoSectorsYet}
              </p>
              {!isWorker && (
                <button
                  type="button"
                  onClick={() => {
                    seedSampleMapData(ownerId);
                    reload();
                  }}
                  className="min-h-[56px] rounded-xl border border-[#C9D2C5] bg-[#F5F6F4] px-5 text-[18px] font-bold text-[#14532D] cursor-pointer"
                >
                  {t.fmLoadSample}
                </button>
              )}
            </div>
          ) : listViewMode ? (
            <div className="space-y-3" role="list">
              {sectors.map((s) => {
                const st = STATUS_STYLE[s.status];
                const StIcon = st.icon;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="listitem"
                    onClick={() => setSelectedSectorId(s.id)}
                    className="w-full text-left rounded-2xl border border-[#DCE3D8] bg-white p-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:border-[#14532D]"
                  >
                    <div>
                      <div className="font-display text-xl font-extrabold text-[#17201A]">
                        {s.name} — {s.crop || t.fmStatusResting}
                      </div>
                      <div className="text-[18px] text-[#4C5950]">
                        {s.areaValue} {unitLabel(s.areaUnit)} · {stageLabel(s.estimatedStageKey)}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-base font-bold ${st.badgeBg}`}
                    >
                      <StIcon className="h-5 w-5" aria-hidden="true" />
                      <span>{statusLabel(s.status)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-3 overflow-auto">
              <div style={{ width: `${Math.round(zoom * 100)}%`, minWidth: '100%' }}>
                <svg
                  viewBox={`0 0 ${svgLayout.width} ${svgLayout.height}`}
                  role="img"
                  aria-label="Schematic farm map with proportional sector blocks"
                  className="w-full h-auto block"
                >
                  <rect
                    x="0"
                    y="0"
                    width={svgLayout.width}
                    height={svgLayout.height}
                    rx="16"
                    fill="#F5F6F4"
                    stroke="#DCE3D8"
                    strokeWidth="2"
                  />
                  {svgLayout.blocks.map(({ sector: s, x, y, w, h }) => {
                    const st = STATUS_STYLE[s.status];
                    const selected = selectedSectorId === s.id;
                    const pathD =
                      s.shape === 'l_shape'
                        ? `M ${x} ${y} H ${x + w} V ${y + Math.round(h * 0.55)} H ${x + Math.round(w * 0.6)} V ${y + h} H ${x} Z`
                        : null;

                    return (
                      <g
                        key={s.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${s.name}, ${s.crop || t.fmStatusResting}, ${statusLabel(s.status)}, ${s.areaValue} ${unitLabel(s.areaUnit)}`}
                        onClick={() => setSelectedSectorId(s.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedSectorId(s.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {pathD ? (
                          <path
                            d={pathD}
                            fill={st.fill}
                            stroke={selected ? '#14532D' : st.stroke}
                            strokeWidth={selected ? 5 : 2.5}
                          />
                        ) : (
                          <rect
                            x={x}
                            y={y}
                            width={w}
                            height={h}
                            rx="14"
                            fill={st.fill}
                            stroke={selected ? '#14532D' : st.stroke}
                            strokeWidth={selected ? 5 : 2.5}
                          />
                        )}
                        <text
                          x={x + 14}
                          y={y + 30}
                          fill={st.text}
                          fontSize="20"
                          fontWeight="800"
                        >
                          {st.sym} {s.name}
                        </text>
                        <text
                          x={x + 14}
                          y={y + 56}
                          fill="#17201A"
                          fontSize="18"
                          fontWeight="700"
                        >
                          {s.crop || t.fmStatusResting}
                        </text>
                        <text
                          x={x + 14}
                          y={y + 82}
                          fill="#4C5950"
                          fontSize="16"
                          fontWeight="600"
                        >
                          {s.areaValue} {unitLabel(s.areaUnit)}
                        </text>
                        <text
                          x={x + 14}
                          y={y + 106}
                          fill={st.text}
                          fontSize="15"
                          fontWeight="700"
                        >
                          {statusLabel(s.status)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="mt-2 px-1 text-base text-[#4C5950]">{t.fmSurveyDisclaimer}</p>
            </div>
          )}

          {/* Legend with icon and word */}
          <section className="rounded-2xl border border-[#DCE3D8] bg-white p-4 space-y-2.5">
            <h2 className="font-display text-lg font-extrabold text-[#17201A]">
              {t.fmLegendTitle}
            </h2>
            <div className="flex flex-wrap gap-2">
              {(['healthy', 'needs_attention', 'problem_found', 'harvest_soon', 'resting'] as SectorStatus[]).map(
                (key) => {
                  const st = STATUS_STYLE[key];
                  const Icon = st.icon;
                  return (
                    <span
                      key={key}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-base font-bold ${st.badgeBg}`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusLabel(key)}</span>
                    </span>
                  );
                },
              )}
            </div>
          </section>

          {/* Selected Sector Card */}
          {selectedSector && (
            <section className="rounded-2xl border-2 border-[#14532D] bg-white p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
                      {selectedSector.name}
                    </h2>
                    {selectedSector.isSample && (
                      <span className="rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2 py-0.5 text-sm font-extrabold text-[#92400E]">
                        {t.fmSampleBadge}
                      </span>
                    )}
                  </div>
                  {(() => {
                    const st = STATUS_STYLE[selectedSector.status];
                    const Icon = st.icon;
                    return (
                      <span
                        className={`mt-2 inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-base font-bold ${st.badgeBg}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{statusLabel(selectedSector.status)}</span>
                      </span>
                    );
                  })()}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakSector(selectedSector)}
                    aria-label={`${t.fmListen} ${selectedSector.name}`}
                    className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] px-3 text-base font-bold text-[#14532D] cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" aria-hidden="true" />
                    <span>{t.fmListen}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSectorId(null)}
                    aria-label={t.fmClose}
                    className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#C9D2C5] text-[#17201A] cursor-pointer"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[18px]">
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">{t.fmSectorCrop}</dt>
                  <dd className="font-bold text-[#17201A]">
                    {selectedSector.crop || t.fmStatusResting}
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">{t.fmSectorArea}</dt>
                  <dd className="font-bold text-[#17201A]">
                    {selectedSector.areaValue} {unitLabel(selectedSector.areaUnit)} (≈{' '}
                    {sqmToHectares(selectedSector.areaSqm)} ha)
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">{t.fmSectorPlanting}</dt>
                  <dd className="font-semibold text-[#17201A]">
                    {selectedSector.plantingDate || t.fmSectorNone}
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">{t.fmSectorStage}</dt>
                  <dd className="font-semibold text-[#17201A]">
                    {stageLabel(selectedSector.estimatedStageKey)}
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">{t.fmSectorLastScan}</dt>
                  <dd className="font-semibold text-[#17201A]">
                    {selectedSector.lastScanText || t.fmSectorNone}
                  </dd>
                </div>
                <div>
                  <dt className="text-base font-bold text-[#4C5950]">
                    {t.fmSectorLastTreatment}
                  </dt>
                  <dd className="font-semibold text-[#17201A]">
                    {selectedSector.lastTreatmentText || t.fmSectorNone}
                  </dd>
                </div>
              </dl>

              {selectedSector.lastTreatmentText && (
                <p className="rounded-xl border border-[#FCD34D] bg-[#FFFBEB] p-3 text-base font-semibold text-[#78350F]">
                  {t.fmSafetyLine}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleScanSector(selectedSector)}
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-4 text-[18px] font-bold text-white cursor-pointer"
                >
                  <Camera className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmBtnScanSector}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenCropRecord}
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
                >
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmBtnOpenCropRecord}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenFarmRecords}
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] cursor-pointer"
                >
                  <FolderKanban className="h-5 w-5" aria-hidden="true" />
                  <span>{t.fmBtnAddFarmRecord}</span>
                </button>
              </div>
            </section>
          )}

          {/* Optional GPS (no tiles loaded) */}
          <section className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-3">
            <button
              type="button"
              disabled={gpsBusy}
              onClick={handleMarkGps}
              className="w-full sm:w-auto min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] cursor-pointer disabled:opacity-60"
            >
              <LocateFixed className="h-5 w-5" aria-hidden="true" />
              <span>{t.fmMarkGps}</span>
            </button>

            {gps && (
              <div className="rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-[18px] font-bold text-[#14532D]">
                  {t.fmGpsSaved}: {gps.latitude}, {gps.longitude}
                  {gps.accuracyMeters != null ? ` (±${gps.accuracyMeters} m)` : ''}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopyText(`${gps.latitude}, ${gps.longitude}`, t.fmGpsCopied)
                  }
                  className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl bg-[#14532D] px-4 text-base font-bold text-white cursor-pointer"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.fmGpsCopy}</span>
                </button>
              </div>
            )}

            {gpsNotice && (
              <p className="text-[18px] text-[#4C5950] font-semibold">{gpsNotice}</p>
            )}
          </section>
        </div>
      )}

      {/* ---------------- TAB 2: SECTORS ---------------- */}
      {tab === 'sectors' && (
        <div className="space-y-5">
          {canManageSectors && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[18px] font-semibold text-[#4C5950]">
                {formatMessage(t.fmOwnSectorsUsed, { used: ownCount })}
              </p>
              <button
                type="button"
                onClick={openAddForm}
                className="min-h-[56px] inline-flex items-center gap-2 rounded-xl bg-[#14532D] px-5 text-[18px] font-bold text-white cursor-pointer"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
                <span>{t.fmAddSector}</span>
              </button>
            </div>
          )}

          {showForm && (
            <form
              onSubmit={handleSaveSector}
              className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-4"
            >
              <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
                {editingSectorId ? t.fmEditSector : t.fmAddSector}
              </h2>
              {formError && (
                <p className="rounded-xl bg-[#FEF2F2] border border-[#DC2626] p-3 text-[18px] font-bold text-[#991B1B]">
                  {formError}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmSectorName} *
                  </span>
                  <input
                    type="text"
                    required
                    value={fName}
                    onChange={(e) => setFName(e.target.value)}
                    placeholder="e.g. SEC-D1"
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmSectorCrop}
                  </span>
                  <input
                    type="text"
                    value={fCrop}
                    onChange={(e) => setFCrop(e.target.value)}
                    placeholder={t.fmRestingCropHint}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmAreaValue}
                  </span>
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    value={fAreaValue}
                    onChange={(e) => setFAreaValue(e.target.value)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmAreaUnit}
                  </span>
                  <select
                    value={fAreaUnit}
                    onChange={(e) => setFAreaUnit(e.target.value as AreaUnit)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                  >
                    {AREA_UNITS.map((u) => (
                      <option key={u} value={u}>
                        {unitLabel(u)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmSectorPlanting}
                  </span>
                  <input
                    type="date"
                    value={fPlanting}
                    onChange={(e) => setFPlanting(e.target.value)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmSectorHarvest}
                  </span>
                  <input
                    type="date"
                    value={fHarvest}
                    onChange={(e) => setFHarvest(e.target.value)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                  />
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmShapeLabel}
                  </span>
                  <select
                    value={fShape}
                    onChange={(e) => setFShape(e.target.value as SectorShape)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                  >
                    {SECTOR_SHAPES.map((sh) => (
                      <option key={sh} value={sh}>
                        {shapeLabel(sh)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                    {t.fmSectorWater}
                  </span>
                  <select
                    value={fWater}
                    onChange={(e) => setFWater(e.target.value as SectorWaterSource)}
                    className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px]"
                  >
                    <option value="rain_fed">{t.fmWaterRainFed}</option>
                    <option value="irrigated">{t.fmWaterIrrigated}</option>
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="block text-[18px] font-bold text-[#17201A] mb-1">
                  {t.fmSectorSoil}
                </span>
                <input
                  type="text"
                  value={fSoil}
                  onChange={(e) => setFSoil(e.target.value)}
                  className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-4 text-[18px]"
                />
              </label>

              {!teamSession && (
                <div className="rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] p-4 space-y-2">
                  <div className="text-[18px] font-bold text-[#17201A]">
                    {t.fmAssignWorkers}
                  </div>
                  {workerMembers.length === 0 ? (
                    <p className="text-base text-[#4C5950]">{t.fmNoWorkersYet}</p>
                  ) : (
                    <div className="space-y-2">
                      {workerMembers.map((w) => (
                        <label key={w.id} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={fWorkers.includes(w.id)}
                            onChange={(e) => {
                              setFWorkers((prev) =>
                                e.target.checked
                                  ? [...prev, w.id]
                                  : prev.filter((id) => id !== w.id),
                              );
                            }}
                            className="h-6 w-6 accent-[#14532D]"
                          />
                          <span className="text-[18px] font-semibold text-[#17201A]">
                            {w.fullName}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p className="text-base text-[#4C5950]">{t.fmSurveyDisclaimer}</p>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="min-h-[56px] rounded-xl bg-[#14532D] px-6 text-[20px] font-bold text-white cursor-pointer"
                >
                  {t.fmSaveSector}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="min-h-[56px] rounded-xl border border-[#C9D2C5] px-6 text-[20px] font-bold text-[#17201A] cursor-pointer"
                >
                  {t.fmClose}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {sectors.map((s) => {
              const st = STATUS_STYLE[s.status];
              const Icon = st.icon;
              return (
                <article
                  key={s.id}
                  className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-2xl font-extrabold text-[#17201A]">
                          {s.name}
                        </h3>
                        {s.isSample && (
                          <span className="rounded-md bg-[#FEF3C7] border border-[#F59E0B] px-2 py-0.5 text-sm font-extrabold text-[#92400E]">
                            {t.fmSampleBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-[18px] text-[#4C5950]">
                        {s.crop || t.fmStatusResting} · {s.areaValue} {unitLabel(s.areaUnit)} ·{' '}
                        {s.waterSource === 'irrigated' ? t.fmWaterIrrigated : t.fmWaterRainFed}
                      </p>
                      <p className="text-[18px] font-semibold text-[#17201A]">
                        {stageLabel(s.estimatedStageKey)}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1 text-base font-bold ${st.badgeBg}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{statusLabel(s.status)}</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => speakSector(s)}
                      className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl border border-[#DCE3D8] bg-[#F5F6F4] px-3 text-base font-bold text-[#14532D] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      <span>{t.fmListen}</span>
                    </button>
                    {canManageSectors && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditForm(s)}
                          className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl border border-[#C9D2C5] px-4 text-base font-bold text-[#17201A] cursor-pointer"
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                          <span>{t.fmEditSector}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(s)}
                          aria-label={t.fmDeleteSectorTitle}
                          className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#FCA5A5] text-[#991B1B] cursor-pointer"
                        >
                          <Trash2 className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ---------------- TAB 3: CROPS ---------------- */}
      {tab === 'crops' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-4 text-[18px] font-bold text-[#92400E]">
            {t.fmEstimateNotice || FARM_MAP_YIELD_NOTICE}
          </div>

          {cropSummaries.length === 0 ? (
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-6 text-center text-[18px] text-[#4C5950]">
              {t.fmNoSectorsYet}
            </div>
          ) : (
            <>
              {/* Bar chart of planted area by crop with values on bars */}
              <section className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-4">
                <h2 className="font-display text-2xl font-extrabold text-[#17201A]">
                  {t.fmAreaChartTitle}
                </h2>
                <div className="space-y-3">
                  {cropSummaries.map((c) => {
                    const pct = Math.max(12, Math.round((c.totalHa / maxCropHa) * 100));
                    return (
                      <div key={c.crop} className="space-y-1">
                        <div className="text-[18px] font-bold text-[#17201A]">
                          {c.crop} ({c.sectorCount})
                        </div>
                        <div className="h-11 w-full rounded-xl bg-[#ECEFE9] overflow-hidden">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-xl bg-[#14532D] px-3 flex items-center text-white text-base font-extrabold whitespace-nowrap"
                          >
                            {c.totalHa} ha
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Detailed crop quantity cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cropSummaries.map((c) => (
                  <article
                    key={c.crop}
                    className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-2"
                  >
                    <h3 className="font-display text-2xl font-extrabold text-[#14532D]">
                      {c.crop}
                    </h3>
                    <p className="text-[18px] text-[#17201A]">
                      <strong>{t.fmSectorArea}:</strong> {c.totalHa} ha ({c.totalSqm} m²)
                    </p>
                    <p className="text-[18px] text-[#17201A]">
                      <strong>{t.fmExpectedYield}:</strong>{' '}
                      {c.yieldRangeText ?? t.fmNoYieldData}
                    </p>
                    {c.harvestWindowNote && (
                      <p className="text-[18px] text-[#4C5950]">
                        <strong>{t.fmHarvestWindow}:</strong> {c.harvestWindowNote}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ---------------- TAB 4: SUMMARY ---------------- */}
      {tab === 'summary' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-4">
              <div className="font-display text-2xl font-extrabold text-[#14532D]">
                {summary.totalAreaHa} ha
              </div>
              <div className="text-base font-semibold text-[#4C5950]">{t.fmSumTotalArea}</div>
            </div>
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-4">
              <div className="font-display text-2xl font-extrabold text-[#14532D]">
                {summary.sectorCount}
              </div>
              <div className="text-base font-semibold text-[#4C5950]">{t.fmSumSectors}</div>
            </div>
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-4">
              <div className="font-display text-2xl font-extrabold text-[#14532D]">
                {summary.cropCount}
              </div>
              <div className="text-base font-semibold text-[#4C5950]">{t.fmSumCrops}</div>
            </div>
            <div className="rounded-2xl border border-[#DCE3D8] bg-white p-4">
              <div className="font-display text-2xl font-extrabold text-[#991B1B]">
                {summary.attentionCount}
              </div>
              <div className="text-base font-semibold text-[#4C5950]">{t.fmSumAttention}</div>
            </div>
          </div>

          <section className="rounded-2xl border border-[#DCE3D8] bg-white p-5 space-y-3 text-[18px]">
            <p>
              <strong>{t.fmSumNextHarvest}:</strong>{' '}
              {summary.nextHarvest
                ? `${summary.nextHarvest.crop} (${summary.nextHarvest.sectorName}) — ${summary.nextHarvest.date}`
                : t.fmSectorNone}
            </p>
            <p>
              <strong>{t.fmSumTreatments}:</strong> {summary.treatmentsCount}
            </p>
            <p>
              <strong>{t.fmSumSpent}:</strong> {formatNaira(summary.moneySpentNaira)}
            </p>
            <p>
              <strong>{t.fmSumEarned}:</strong> {formatNaira(summary.moneyEarnedNaira)}
            </p>
            {summary.treatmentsCount > 0 && (
              <p className="rounded-xl border border-[#FCD34D] bg-[#FFFBEB] p-3 text-base font-semibold text-[#78350F]">
                {t.fmSafetyLine}
              </p>
            )}
          </section>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareSummaryText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#14532D] px-6 text-[20px] font-bold text-white"
            >
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
              <span>{t.fmShareSummary}</span>
            </a>
            <button
              type="button"
              onClick={() => void handleCopyText(shareSummaryText, t.fmSummaryCopied)}
              className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#14532D] bg-white px-6 text-[18px] font-bold text-[#14532D] cursor-pointer"
            >
              <Copy className="h-5 w-5" aria-hidden="true" />
              <span>{t.fmCopySummary}</span>
            </button>
          </div>
        </div>
      )}

      {/* PRO Modal (placeholder, no payment or card fields) */}
      {showProModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#17201A]/50 p-4"
          onClick={() => setShowProModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="pro-modal-title"
                className="font-display text-2xl font-extrabold text-[#17201A] flex items-center gap-2"
              >
                <Crown className="h-6 w-6 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.fmProModalTitle}</span>
              </h2>
              <button
                type="button"
                onClick={() => setShowProModal(false)}
                aria-label={t.fmClose}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-[#C9D2C5] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <ul className="space-y-2 text-[18px] text-[#17201A] font-semibold">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.fmProModalBullets1}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.fmProModalBullets2}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-6 w-6 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.fmProModalBullets3}</span>
              </li>
            </ul>

            <p className="rounded-xl border border-[#BBD4BF] bg-[#EEF6EC] p-4 text-[18px] font-semibold text-[#14532D]">
              {t.fmProHonestNote}
            </p>
            <p className="text-base text-[#4C5950]">{t.fmFreeLimitsNote}</p>

            <button
              type="button"
              disabled
              className="w-full min-h-[56px] rounded-xl bg-[#4D7C0F] opacity-80 px-6 text-[20px] font-bold text-white cursor-not-allowed"
            >
              {t.fmUpgradeBtn}
            </button>
            <button
              type="button"
              onClick={() => setShowProModal(false)}
              className="w-full min-h-[56px] rounded-xl border border-[#C9D2C5] px-6 text-[18px] font-bold text-[#17201A] cursor-pointer"
            >
              {t.fmClose}
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.fmDeleteSectorTitle}
        body={t.fmDeleteSectorBody}
        confirmLabel={t.shDelete}
        cancelLabel={t.fmClose}
        destructive
        onConfirm={() => {
          if (deleteTarget) {
            deleteMapSector(ownerId, deleteTarget.id);
            if (selectedSectorId === deleteTarget.id) setSelectedSectorId(null);
            setDeleteTarget(null);
            reload();
            notify(t.fmSectorDeleted);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
