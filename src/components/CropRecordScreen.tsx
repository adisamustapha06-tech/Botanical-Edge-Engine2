import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  Droplets,
  FileText,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Leaf,
  Lock,
  Mic,
  MicOff,
  Pencil,
  Plus,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShoppingBasket,
  Sprout,
  Trash2,
  TrendingUp,
  Wheat,
  XCircle,
} from 'lucide-react';
import { IMAGES, type Language } from '../lib/constants';
import { AppPhoto } from './AppPhoto';
import {
  ACTIVITY_TYPES,
  AMOUNT_UNITS,
  CROP_STAGES,
  HARVEST_UNITS,
  QUALITY_GRADES,
  SOIL_TYPES,
  TREATMENT_METHODS,
  TREATMENT_RESULTS,
  WATER_SOURCES,
  type ActivityType,
  type CropStage,
  type HarvestHandoverPayload,
  type QualityGrade,
  type SoilType,
  type TreatmentMethod,
  type TreatmentResult,
  type WaterSource,
} from '../lib/cropRecordConfig';
import {
  addCropActivity,
  addCropCheckIn,
  addCropHarvest,
  addCropTreatment,
  buildCropRecordsCsv,
  closeCropRecord,
  createCropRecord,
  deleteCropActivity,
  deleteCropCheckIn,
  deleteCropHarvest,
  deleteCropRecord,
  deleteCropTreatment,
  formatReadableDate,
  getActiveHarvestRestriction,
  getCropPhotoFromDb,
  getCropRecordById,
  getCropUsageStatus,
  getDaysSincePlanting,
  getScansLinkedToCrop,
  getTreatmentPrefillFromScan,
  listCropRecords,
  reopenCropRecord,
  saveCropPhotoToDb,
  updateCropActivity,
  updateCropCheckIn,
  updateCropHarvest,
  updateCropRecordDetails,
  updateCropTreatment,
  type CropActivity,
  type CropCheckIn,
  type CropHarvest,
  type CropRecord,
  type CropTreatment,
} from '../lib/cropRecordStorage';
import { deductInputStockForTreatment } from '../lib/farmRecordsStorage';
import { CODEX_UI } from '../lib/codexTranslations';
import { formatMessage, type Translations } from '../lib/i18n';
import { compressPhoto, createThumbnail, listStoredScans, type StoredScanRecord } from '../lib/scanStorage';
import {
  canAdd,
  canDeleteRecord,
  canEditRecord,
  logTeamActivity,
  type ActorInfo,
  type TeamSession,
} from '../lib/teamService';
import { ConfirmDialog } from './ConfirmDialog';
import type { AttachedScanPayload } from './ScanResultScreen';

interface CropRecordScreenProps {
  t: Translations;
  language: Language;
  userId: string;
  teamSession?: TeamSession | null;
  actor?: ActorInfo;
  attachedScan?: AttachedScanPayload | null;
  scanRefreshTick?: number;
  onBackToHome: () => void;
  onOpenSavedScan: (scanId: string) => void;
  onSellHarvest: (payload: HarvestHandoverPayload) => void;
  onOpenCodexForCrop?: (crop: string) => void;
  onNotify?: (message: string) => void;
}

type ViewMode = 'list' | 'form' | 'detail' | 'report';

type PendingEntryDelete =
  | { kind: 'crop'; crop: CropRecord }
  | { kind: 'activity'; id: string }
  | { kind: 'checkin'; id: string }
  | { kind: 'treatment'; id: string }
  | { kind: 'harvest'; id: string };

const SPEECH_LANG_MAP: Record<Language, string> = {
  en: 'en-NG',
  yo: 'yo-NG',
  ig: 'ig-NG',
  ha: 'ha-NG',
};

function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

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

export function CropRecordScreen({
  t,
  language,
  userId,
  teamSession = null,
  actor,
  attachedScan = null,
  scanRefreshTick = 0,
  onBackToHome,
  onOpenSavedScan,
  onSellHarvest,
  onOpenCodexForCrop,
  onNotify,
}: CropRecordScreenProps) {
  const isOwner = !teamSession;
  const canAddCrop = canAdd('crops_scans', teamSession);
  const activeActor: ActorInfo = actor ?? {
    id: teamSession ? teamSession.memberId : userId,
    name: teamSession ? teamSession.memberName : 'Owner',
    role: teamSession ? teamSession.role : 'owner',
  };
  const [records, setRecords] = useState<CropRecord[]>(() => listCropRecords(userId));
  const [usage, setUsage] = useState(() => getCropUsageStatus(userId));
  const [allScans, setAllScans] = useState<StoredScanRecord[]>(() => listStoredScans(userId));
  const [tab, setTab] = useState<'active' | 'past'>('active');
  const [personFilter, setPersonFilter] = useState<string>('all');
  const [view, setView] = useState<ViewMode>('list');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingCropId, setEditingCropId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [pendingDelete, setPendingDelete] = useState<PendingEntryDelete | null>(null);
  const [checkInPhotos, setCheckInPhotos] = useState<Record<string, string>>({});

  // New / Edit Crop Form State
  const [fCrop, setFCrop] = useState('');
  const [fVariety, setFVariety] = useState('');
  const [fFarm, setFFarm] = useState('');
  const [fSector, setFSector] = useState('SEC-A1');
  const [fPlantingDate, setFPlantingDate] = useState(todayIso());
  const [fArea, setFArea] = useState('');
  const [fSeedSource, setFSeedSource] = useState('');
  const [fSoil, setFSoil] = useState<SoilType>('loam');
  const [fWater, setFWater] = useState<WaterSource>('rain');
  const [fStage, setFStage] = useState<CropStage>('planted');
  const [fCoverPhoto, setFCoverPhoto] = useState<string>('');
  const [fFormError, setFFormError] = useState('');
  const [fPendingScanId, setFPendingScanId] = useState<string | undefined>(undefined);

  // Activity Form State
  const [showActForm, setShowActForm] = useState(false);
  const [editActId, setEditActId] = useState<string | null>(null);
  const [actType, setActType] = useState<ActivityType>('weeding');
  const [actDate, setActDate] = useState(todayIso());
  const [actNotes, setActNotes] = useState('');

  // Check-in Form State
  const [showChkForm, setShowChkForm] = useState(false);
  const [editChkId, setEditChkId] = useState<string | null>(null);
  const [chkDate, setChkDate] = useState(todayIso());
  const [chkNote, setChkNote] = useState('');
  const [chkThumb, setChkThumb] = useState('');
  const [chkFull, setChkFull] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState('');
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  // Treatment Form State
  const [showTrtForm, setShowTrtForm] = useState(false);
  const [editTrtId, setEditTrtId] = useState<string | null>(null);
  const [trtActive, setTrtActive] = useState('');
  const [trtBrand, setTrtBrand] = useState('');
  const [trtAmount, setTrtAmount] = useState('');
  const [trtUnit, setTrtUnit] = useState('ml');
  const [trtMethod, setTrtMethod] = useState<TreatmentMethod>('spray');
  const [trtArea, setTrtArea] = useState('');
  const [trtDate, setTrtDate] = useState(todayIso());
  const [trtCost, setTrtCost] = useState('');
  const [trtWaitingDays, setTrtWaitingDays] = useState('');
  const [trtResult, setTrtResult] = useState<'' | TreatmentResult>('');
  const [trtNotes, setTrtNotes] = useState('');
  const [trtFromScanId, setTrtFromScanId] = useState<string | undefined>(undefined);
  const [trtNotice, setTrtNotice] = useState('');

  // Harvest Form State
  const [showHrvForm, setShowHrvForm] = useState(false);
  const [editHrvId, setEditHrvId] = useState<string | null>(null);
  const [hrvDate, setHrvDate] = useState(todayIso());
  const [hrvQty, setHrvQty] = useState('');
  const [hrvUnit, setHrvUnit] = useState('kg');
  const [hrvGrade, setHrvGrade] = useState<QualityGrade>('grade_a');
  const [hrvLosses, setHrvLosses] = useState('');
  const [hrvNotes, setHrvNotes] = useState('');

  useEffect(() => {
    setRecords(listCropRecords(userId));
    setUsage(getCropUsageStatus(userId));
    setAllScans(listStoredScans(userId));
  }, [userId, scanRefreshTick]);

  // Stop voice recognition on unmount
  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
    };
  }, []);

  const selectedRecord = useMemo(
    () => (selectedId ? records.find((r) => r.id === selectedId) ?? null : null),
    [records, selectedId],
  );

  // Load full check-in photos from IndexedDB when viewing detail/report
  useEffect(() => {
    if (!selectedRecord) return;
    let active = true;
    const ids = selectedRecord.checkIns.filter((ci) => ci.hasFullPhoto).map((ci) => ci.id);
    if (ids.length === 0) return;
    void (async () => {
      const next: Record<string, string> = {};
      for (const id of ids) {
        const photo = await getCropPhotoFromDb(id);
        if (photo) next[id] = photo;
      }
      if (active && Object.keys(next).length > 0) {
        setCheckInPhotos((prev) => ({ ...prev, ...next }));
      }
    })();
    return () => {
      active = false;
    };
  }, [selectedRecord]);

  const linkedScans = useMemo(
    () => (selectedRecord ? getScansLinkedToCrop(selectedRecord, allScans) : []),
    [selectedRecord, allScans],
  );

  const peopleOptions = useMemo(() => {
    const map = new Map<string, string>();
    for (const r of records) {
      if (r.addedByName) {
        const key = r.addedById || r.addedByName;
        if (!map.has(key)) map.set(key, r.addedByName);
      }
    }
    return Array.from(map.entries()).map(([id, name]) => ({ id, name }));
  }, [records]);

  const matchesPerson = (rec: CropRecord) => {
    if (!isOwner || personFilter === 'all') return true;
    return (rec.addedById || rec.addedByName) === personFilter;
  };

  const activeRecords = useMemo(
    () => records.filter((r) => r.status === 'active' && matchesPerson(r)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [records, isOwner, personFilter],
  );
  const pastRecords = useMemo(
    () => records.filter((r) => r.status === 'past' && matchesPerson(r)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [records, isOwner, personFilter],
  );
  const visibleRecords = tab === 'active' ? activeRecords : pastRecords;

  const refreshState = (nextSelectedId?: string | null) => {
    const nextList = listCropRecords(userId);
    setRecords(nextList);
    setUsage(getCropUsageStatus(userId));
    setAllScans(listStoredScans(userId));
    if (nextSelectedId !== undefined) setSelectedId(nextSelectedId);
  };

  const flash = (msg: string) => {
    setNotice(msg);
    onNotify?.(msg);
    window.setTimeout(() => setNotice(''), 3500);
  };

  // Label helpers
  const waterLabel = (w: WaterSource): string => {
    switch (w) {
      case 'rain': return t.crWaterRain;
      case 'well': return t.crWaterWell;
      case 'borehole': return t.crWaterBorehole;
      case 'river': return t.crWaterRiver;
    }
  };

  const soilLabel = (s: SoilType): string => {
    switch (s) {
      case 'loam': return t.crSoilLoam;
      case 'clay': return t.crSoilClay;
      case 'sandy': return t.crSoilSandy;
      case 'silt': return t.crSoilSilt;
      case 'mixed': return t.crSoilMixed;
      case 'unknown': return t.crSoilUnknown;
    }
  };

  const stageLabel = (st: CropStage): string => {
    switch (st) {
      case 'land_prep': return t.crStageLandPrep;
      case 'planted': return t.crStagePlanted;
      case 'seedling': return t.crStageSeedling;
      case 'vegetative': return t.crStageVegetative;
      case 'flowering': return t.crStageFlowering;
      case 'fruiting': return t.crStageFruiting;
      case 'ready': return t.crStageReady;
      case 'harvested': return t.crStageHarvested;
    }
  };

  const activityLabel = (a: ActivityType): string => {
    switch (a) {
      case 'land_prep': return t.crActivityLandPrep;
      case 'planting': return t.crActivityPlanting;
      case 'weeding': return t.crActivityWeeding;
      case 'watering': return t.crActivityWatering;
      case 'fertilizer': return t.crActivityFertilizer;
      case 'pruning': return t.crActivityPruning;
      case 'other': return t.crActivityOther;
    }
  };

  const methodLabel = (m: TreatmentMethod): string => {
    switch (m) {
      case 'spray': return t.crMethodSpray;
      case 'broadcast': return t.crMethodBroadcast;
      case 'side_dress': return t.crMethodSideDress;
      case 'ring': return t.crMethodRing;
      case 'foliar': return t.crMethodFoliar;
      case 'drench': return t.crMethodDrench;
      case 'other': return t.crMethodOther;
    }
  };

  const resultLabel = (r?: TreatmentResult): string => {
    switch (r) {
      case 'recovered': return t.crResultRecovered;
      case 'improving': return t.crResultImproving;
      case 'not_improving': return t.crResultNotImproving;
      default: return t.crResultNotYet;
    }
  };

  const gradeLabel = (g: QualityGrade): string => {
    switch (g) {
      case 'grade_a': return t.crGradeA;
      case 'grade_b': return t.crGradeB;
      case 'grade_c': return t.crGradeC;
      case 'mixed': return t.crGradeMixed;
    }
  };

  // ---------- Form launchers ----------

  const openNewCropForm = (template?: Partial<CropRecord>, scanToLink?: string) => {
    if (!usage.canAdd) {
      flash(formatMessage(t.crLimitReachedBody, { limit: usage.limit }));
      return;
    }
    setEditingCropId(null);
    setFCrop(template?.crop || attachedScan?.crop || '');
    setFVariety(template?.variety || '');
    setFFarm(template?.farmName || '');
    setFSector(template?.sector || attachedScan?.sector || 'SEC-A1');
    setFPlantingDate(todayIso());
    setFArea(template?.areaOrPlants || '');
    setFSeedSource(template?.seedSource || '');
    setFSoil(template?.soilType || 'loam');
    setFWater(template?.waterSource || 'rain');
    setFStage('planted');
    setFCoverPhoto('');
    setFPendingScanId(scanToLink || attachedScan?.scanId);
    setFFormError('');
    setView('form');
    window.scrollTo({ top: 0 });
  };

  const openEditCropForm = (rec: CropRecord) => {
    setEditingCropId(rec.id);
    setFCrop(rec.crop);
    setFVariety(rec.variety || '');
    setFFarm(rec.farmName);
    setFSector(rec.sector);
    setFPlantingDate(rec.plantingDate);
    setFArea(rec.areaOrPlants);
    setFSeedSource(rec.seedSource);
    setFSoil(rec.soilType);
    setFWater(rec.waterSource);
    setFStage(rec.stage);
    setFCoverPhoto(rec.coverPhotoUrl || '');
    setFPendingScanId(undefined);
    setFFormError('');
    setView('form');
    window.scrollTo({ top: 0 });
  };

  const handleCoverPhotoPick = async (file?: File | null) => {
    if (!file) return;
    try {
      const compressed = await compressPhoto(file);
      const thumb = await createThumbnail(compressed.dataUrl);
      setFCoverPhoto(thumb);
    } catch {
      // Ignore invalid image
    }
  };

  const handleSaveCropForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fCrop.trim() || !fFarm.trim() || !fSector.trim() || !fPlantingDate.trim()) {
      setFFormError(t.crRequiredError);
      return;
    }

    if (editingCropId) {
      updateCropRecordDetails(userId, editingCropId, {
        crop: fCrop.trim(),
        variety: fVariety.trim(),
        farmName: fFarm.trim(),
        sector: fSector.trim(),
        plantingDate: fPlantingDate,
        areaOrPlants: fArea.trim(),
        seedSource: fSeedSource.trim(),
        soilType: fSoil,
        waterSource: fWater,
        stage: fStage,
        coverPhotoUrl: fCoverPhoto || undefined,
      });
      refreshState(editingCropId);
      setView('detail');
      flash(t.crSavedToast);
      return;
    }

    const res = createCropRecord(userId, {
      crop: fCrop,
      variety: fVariety,
      farmName: fFarm,
      sector: fSector,
      plantingDate: fPlantingDate,
      areaOrPlants: fArea,
      seedSource: fSeedSource,
      soilType: fSoil,
      waterSource: fWater,
      stage: fStage,
      coverPhotoUrl: fCoverPhoto || undefined,
      linkedScanIds: fPendingScanId ? [fPendingScanId] : [],
      addedById: activeActor.id,
      addedByName: activeActor.name,
    });

    if (!res.ok) {
      setUsage(res.usage);
      setFFormError(formatMessage(t.crLimitReachedBody, { limit: res.usage.limit }));
      return;
    }

    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'added',
      section: 'crops_scans',
      summary: `created a crop record for ${fCrop.trim()} (${fSector.trim()})`,
    });

    refreshState(res.data.id);
    setTab('active');
    setView('detail');
    flash(t.crSavedToast);
  };

  const handleAttachScanToCrop = (rec: CropRecord, scanId: string) => {
    const nextIds = Array.from(new Set([...(rec.linkedScanIds || []), scanId]));
    updateCropRecordDetails(userId, rec.id, { linkedScanIds: nextIds });
    refreshState(rec.id);
    flash(t.crSavedToast);
  };

  // ---------- CSV Export (always free) ----------

  const handleExportCsv = () => {
    const csv = buildCropRecordsCsv(records);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bee-crop-records-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    flash(t.crExportedNote);
  };

  // ---------- Activities ----------

  const openActivityForm = (existing?: CropActivity) => {
    if (!existing && !usage.canAdd) {
      flash(formatMessage(t.crLimitReachedBody, { limit: usage.limit }));
      return;
    }
    setEditActId(existing?.id || null);
    setActType(existing?.type || 'weeding');
    setActDate(existing?.date || todayIso());
    setActNotes(existing?.notes || '');
    setShowActForm(true);
  };

  const handleSaveActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;
    if (editActId) {
      updateCropActivity(userId, selectedRecord.id, editActId, {
        type: actType,
        date: actDate,
        notes: actNotes,
      });
      refreshState(selectedRecord.id);
      setShowActForm(false);
      flash(t.crSavedToast);
      return;
    }
    const res = addCropActivity(userId, selectedRecord.id, {
      type: actType,
      date: actDate,
      notes: actNotes,
      addedById: activeActor.id,
      addedByName: activeActor.name,
    });
    if (!res.ok) {
      setUsage(res.usage);
      flash(formatMessage(t.crLimitReachedBody, { limit: res.usage.limit }));
      return;
    }
    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'added',
      section: 'crops_scans',
      summary: `added a ${actType} activity on ${selectedRecord.sector}`,
    });
    refreshState(selectedRecord.id);
    setShowActForm(false);
    flash(t.crSavedToast);
  };

  // ---------- Check-ins & voice typing ----------

  const openCheckInForm = (existing?: CropCheckIn) => {
    if (!existing && !usage.canAdd) {
      flash(formatMessage(t.crLimitReachedBody, { limit: usage.limit }));
      return;
    }
    setEditChkId(existing?.id || null);
    setChkDate(existing?.date || todayIso());
    setChkNote(existing?.note || '');
    setChkThumb(existing?.photoUrl || '');
    setChkFull('');
    setVoiceMessage('');
    setShowChkForm(true);
  };

  const handleCheckInPhotoPick = async (file?: File | null) => {
    if (!file) return;
    try {
      const compressed = await compressPhoto(file);
      const thumb = await createThumbnail(compressed.dataUrl);
      setChkFull(compressed.dataUrl);
      setChkThumb(thumb);
    } catch {
      // Ignore
    }
  };

  const handleToggleVoice = () => {
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }
    if (!navigator.onLine) {
      setVoiceMessage(t.crSpeakOfflineNote);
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
      setVoiceMessage(t.crSpeakUnsupportedNote);
      return;
    }

    try {
      const rec = new SpeechCtor();
      rec.lang = SPEECH_LANG_MAP[language];
      rec.interimResults = false;
      rec.onresult = (ev) => {
        let spoken = '';
        for (let i = 0; i < ev.results.length; i += 1) {
          spoken += `${ev.results[i][0]?.transcript || ''} `;
        }
        const clean = spoken.trim();
        if (clean) {
          setChkNote((prev) => (prev.trim() ? `${prev.trim()} ${clean}` : clean));
        }
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setVoiceMessage('');
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
      setVoiceMessage(t.crSpeakUnsupportedNote);
    }
  };

  const handleSaveCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;
    if (editChkId) {
      updateCropCheckIn(userId, selectedRecord.id, editChkId, {
        date: chkDate,
        note: chkNote,
      });
      refreshState(selectedRecord.id);
      setShowChkForm(false);
      flash(t.crSavedToast);
      return;
    }
    const res = addCropCheckIn(userId, selectedRecord.id, {
      date: chkDate,
      note: chkNote,
      photoUrl: chkThumb || undefined,
      hasFullPhoto: Boolean(chkFull),
      addedById: activeActor.id,
      addedByName: activeActor.name,
    });
    if (!res.ok) {
      setUsage(res.usage);
      flash(formatMessage(t.crLimitReachedBody, { limit: res.usage.limit }));
      return;
    }
    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'added',
      section: 'crops_scans',
      summary: `added a check-in on ${selectedRecord.sector}`,
    });
    if (chkFull) {
      await saveCropPhotoToDb(res.data.id, chkFull);
      setCheckInPhotos((prev) => ({ ...prev, [res.data.id]: chkFull }));
    }
    refreshState(selectedRecord.id);
    setShowChkForm(false);
    flash(t.crSavedToast);
  };

  // ---------- Treatments ----------

  const openTreatmentForm = (existing?: CropTreatment) => {
    if (!existing && !usage.canAdd) {
      flash(formatMessage(t.crLimitReachedBody, { limit: usage.limit }));
      return;
    }
    setEditTrtId(existing?.id || null);
    setTrtActive(existing?.activeIngredient || '');
    setTrtBrand(existing?.brand || '');
    setTrtAmount(existing?.amount || '');
    setTrtUnit(existing?.unit || 'ml');
    setTrtMethod(existing?.method || 'spray');
    setTrtArea(existing?.areaTreated || selectedRecord?.areaOrPlants || '');
    setTrtDate(existing?.date || todayIso());
    setTrtCost(existing?.costNaira !== undefined ? String(existing.costNaira) : '');
    setTrtWaitingDays(
      existing?.waitingDays !== undefined && existing?.waitingDays !== null
        ? String(existing.waitingDays)
        : '',
    );
    setTrtResult(existing?.result || '');
    setTrtNotes(existing?.notes || '');
    setTrtFromScanId(existing?.fromScanId);
    setTrtNotice('');
    setShowTrtForm(true);
  };

  const handleUseLastScanTreatment = () => {
    const candidate = linkedScans.find(
      (s) => (s.remedies && s.remedies.length > 0) || Boolean(s.treated?.product),
    ) || linkedScans[0] || allScans.find(
      (s) => (s.remedies && s.remedies.length > 0) || Boolean(s.treated?.product),
    );
    if (!candidate) {
      setTrtNotice(t.crNoLastScanNote);
      return;
    }
    const prefill = getTreatmentPrefillFromScan(candidate);
    if (prefill.activeIngredient) setTrtActive(prefill.activeIngredient);
    if (prefill.brand) setTrtBrand(prefill.brand);
    if (prefill.amount) setTrtAmount(prefill.amount);
    if (prefill.method) setTrtMethod(prefill.method);
    if (prefill.notes) setTrtNotes(prefill.notes);
    setTrtFromScanId(prefill.fromScanId);
    // Waiting period is intentionally never guessed
    setTrtWaitingDays('');
    setTrtNotice(t.crPrefilledFromScan);
  };

  const handleSaveTreatment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord || !trtActive.trim()) return;
    const costNum = trtCost.trim() ? Number(trtCost.replace(/,/g, '')) : undefined;
    const waitNum = trtWaitingDays.trim() !== '' ? Number(trtWaitingDays) : null;
    const payload = {
      activeIngredient: trtActive,
      brand: trtBrand,
      amount: trtAmount,
      unit: trtUnit,
      method: trtMethod,
      areaTreated: trtArea,
      date: trtDate,
      costNaira: costNum !== undefined && Number.isFinite(costNum) && costNum >= 0 ? costNum : undefined,
      result: trtResult || undefined,
      waitingDays: waitNum !== null && Number.isFinite(waitNum) && waitNum >= 0 ? waitNum : null,
      fromScanId: trtFromScanId,
      notes: trtNotes,
    };
    if (editTrtId) {
      updateCropTreatment(userId, selectedRecord.id, editTrtId, payload);
      refreshState(selectedRecord.id);
      setShowTrtForm(false);
      flash(t.crSavedToast);
      return;
    }
    const res = addCropTreatment(userId, selectedRecord.id, {
      ...payload,
      addedById: activeActor.id,
      addedByName: activeActor.name,
    });
    if (!res.ok) {
      setUsage(res.usage);
      flash(formatMessage(t.crLimitReachedBody, { limit: res.usage.limit }));
      return;
    }
    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'added',
      section: 'crops_scans',
      summary: `added a ${trtBrand || trtActive || 'treatment'} treatment on ${selectedRecord.sector}`,
    });
    const deduction = deductInputStockForTreatment(
      userId,
      trtActive,
      trtBrand,
      trtAmount,
      trtUnit,
    );
    refreshState(selectedRecord.id);
    setShowTrtForm(false);
    flash(
      deduction
        ? `${t.crSavedToast} ${formatMessage(t.frStockDeductedToast, {
            name: deduction.matchedItemName,
            left: deduction.newQuantityLeft,
            unit: deduction.unit,
          })}`
        : t.crSavedToast,
    );
  };

  // ---------- Harvests ----------

  const openHarvestForm = (existing?: CropHarvest) => {
    if (!existing && !usage.canAdd) {
      flash(formatMessage(t.crLimitReachedBody, { limit: usage.limit }));
      return;
    }
    setEditHrvId(existing?.id || null);
    setHrvDate(existing?.date || todayIso());
    setHrvQty(existing?.quantity || '');
    setHrvUnit(existing?.unit || 'kg');
    setHrvGrade(existing?.qualityGrade || 'grade_a');
    setHrvLosses(existing?.losses || '');
    setHrvNotes(existing?.notes || '');
    setShowHrvForm(true);
  };

  const handleSaveHarvest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord || !hrvQty.trim()) return;
    const payload = {
      date: hrvDate,
      quantity: hrvQty,
      unit: hrvUnit,
      qualityGrade: hrvGrade,
      losses: hrvLosses,
      notes: hrvNotes,
    };
    if (editHrvId) {
      updateCropHarvest(userId, selectedRecord.id, editHrvId, payload);
      refreshState(selectedRecord.id);
      setShowHrvForm(false);
      flash(t.crSavedToast);
      return;
    }
    const res = addCropHarvest(userId, selectedRecord.id, {
      ...payload,
      addedById: activeActor.id,
      addedByName: activeActor.name,
    });
    if (!res.ok) {
      setUsage(res.usage);
      flash(formatMessage(t.crLimitReachedBody, { limit: res.usage.limit }));
      return;
    }
    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'added',
      section: 'crops_scans',
      summary: `added a harvest entry on ${selectedRecord.sector}`,
    });
    refreshState(selectedRecord.id);
    setShowHrvForm(false);
    flash(t.crSavedToast);
  };

  const handleSellThisHarvest = (rec: CropRecord) => {
    const latest = rec.harvests[0];
    onSellHarvest({
      cropRecordId: rec.id,
      crop: rec.crop,
      variety: rec.variety,
      farmName: rec.farmName,
      sector: rec.sector,
      plantingDate: rec.plantingDate,
      harvestDate: latest?.date,
      quantity: latest?.quantity,
      unit: latest?.unit,
      qualityGrade: latest?.qualityGrade,
      losses: latest?.losses,
    });
  };

  // ---------- Confirm Delete ----------

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'crop') {
      await deleteCropRecord(userId, pendingDelete.crop.id);
      refreshState(null);
      setView('list');
      flash(t.recordDeleted);
    } else if (selectedRecord) {
      if (pendingDelete.kind === 'activity') {
        deleteCropActivity(userId, selectedRecord.id, pendingDelete.id);
      } else if (pendingDelete.kind === 'checkin') {
        await deleteCropCheckIn(userId, selectedRecord.id, pendingDelete.id);
      } else if (pendingDelete.kind === 'treatment') {
        deleteCropTreatment(userId, selectedRecord.id, pendingDelete.id);
      } else if (pendingDelete.kind === 'harvest') {
        deleteCropHarvest(userId, selectedRecord.id, pendingDelete.id);
      }
      refreshState(selectedRecord.id);
      flash(t.recordDeleted);
    }
    setPendingDelete(null);
  };

  // ---------- Free Limit Card ----------

  const renderLimitCard = () => {
    if (!isOwner) return null;
    const barColor =
      usage.reminderLevel === 'limit'
        ? 'bg-[#991B1B]'
        : usage.reminderLevel === 'urgent'
          ? 'bg-[#B45309]'
          : 'bg-[#84CC16]';

    return (
      <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
              <Sprout className="h-5 w-5 text-[#4D7C0F]" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <p className="font-display text-[20px] sm:text-[22px] font-black text-[#17201A] tabular-nums">
              {formatMessage(t.crLimitCounter, { left: usage.remaining, limit: usage.limit })}
            </p>
          </div>
          <span className="text-base font-bold text-[#4C5950] tabular-nums">
            {usage.used}/{usage.limit}
          </span>
        </div>

        <div
          className="h-3 w-full rounded-full bg-[#ECEFE9] overflow-hidden"
          role="progressbar"
          aria-valuenow={usage.remaining}
          aria-valuemin={0}
          aria-valuemax={usage.limit}
        >
          <div
            className={`h-full rounded-full transition-all ${barColor}`}
            style={{ width: `${usage.limit > 0 ? Math.min(100, (usage.remaining / usage.limit) * 100) : 0}%` }}
          />
        </div>

        {usage.reminderLevel === 'gentle' && (
          <p className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-3.5 text-[18px] text-[#17201A] flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[#4D7C0F] shrink-0 mt-1" aria-hidden="true" />
            <span>{formatMessage(t.crLimitGentleReminder, { left: usage.remaining })}</span>
          </p>
        )}

        {usage.reminderLevel === 'urgent' && (
          <p className="rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] p-3.5 text-[18px] font-bold text-[#92400E] flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-1" aria-hidden="true" />
            <span>{formatMessage(t.crLimitUrgentReminder, { left: usage.remaining })}</span>
          </p>
        )}

        {usage.reminderLevel === 'limit' && (
          <div className="rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] p-4 space-y-1.5">
            <p className="font-display text-[20px] font-black text-[#17201A] flex items-center gap-2">
              <Lock className="h-5 w-5 text-[#B45309] shrink-0" aria-hidden="true" />
              <span>{t.crLimitReachedTitle}</span>
            </p>
            <p className="text-[18px] text-[#17201A] leading-relaxed">
              {formatMessage(t.crLimitReachedBody, { limit: usage.limit })}
            </p>
          </div>
        )}
      </div>
    );
  };

  // ---------- Title heading helper ----------
  const renderAccentTitle = (title: string, accent: string) => {
    const idx = title.toLowerCase().indexOf(accent.toLowerCase());
    if (idx === -1) return title;
    return (
      <>
        {title.slice(0, idx)}
        <span className="text-[#4D7C0F]">{title.slice(idx, idx + accent.length)}</span>
        {title.slice(idx + accent.length)}
      </>
    );
  };

  // ---------- REPORT VIEW (printable / Save as PDF) ----------
  if (view === 'report' && selectedRecord) {
    const restriction = getActiveHarvestRestriction(selectedRecord);
    const totalCost = selectedRecord.treatments.reduce((sum, tr) => sum + (tr.costNaira || 0), 0);
    const days = getDaysSincePlanting(selectedRecord.plantingDate);
    const chronologicalCheckIns = [...selectedRecord.checkIns].sort((a, b) => a.date.localeCompare(b.date));

    return (
      <section className="space-y-6 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => setView('detail')}
            className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.crReportCloseBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.crReportPrintBtn}</span>
          </button>
        </div>

        <article
          id="bee-crop-report"
          className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 space-y-6 print:border-0 print:rounded-none print:p-0"
        >
          <header className="border-b border-[#E2E7DF] pb-4 space-y-1">
            <p className="text-base font-bold text-[#4D7C0F]">BEE — Botanical Edge Engine</p>
            <h1 className="font-display text-[28px] sm:text-[32px] font-black text-[#17201A]">
              {t.crReportTitle}: {selectedRecord.crop}
              {selectedRecord.variety ? ` (${selectedRecord.variety})` : ''}
            </h1>
            <p className="text-[18px] text-[#4C5950]">
              {formatMessage(t.crReportGenerated, { date: formatReadableDate(todayIso()) })}
            </p>
          </header>

          {/* Crop details */}
          <div className="space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crReportCropDetails}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[18px] text-[#17201A]">
              <p><strong>{t.crFarmLabel}:</strong> {selectedRecord.farmName}</p>
              <p><strong>{t.crSectorLabel}:</strong> {selectedRecord.sector}</p>
              <p><strong>{t.crPlantingDateLabel}:</strong> {formatReadableDate(selectedRecord.plantingDate)} ({formatMessage(t.crDayCount, { days })})</p>
              <p><strong>{t.crAreaLabel}:</strong> {selectedRecord.areaOrPlants || t.crUnknownValue}</p>
              <p><strong>{t.crSeedSourceLabel}:</strong> {selectedRecord.seedSource || t.crUnknownValue}</p>
              <p><strong>{t.crSoilTypeLabel}:</strong> {soilLabel(selectedRecord.soilType)}</p>
              <p><strong>{t.crWaterSourceLabel}:</strong> {waterLabel(selectedRecord.waterSource)}</p>
              <p><strong>{t.crStageLabel}:</strong> {stageLabel(selectedRecord.stage)} · {selectedRecord.status === 'active' ? t.crStatusActive : t.crStatusPast}</p>
            </div>
          </div>

          {/* Waiting period summary */}
          {(restriction.latestSafeDate || restriction.hasUnknownWaitingPeriod) && (
            <div className="rounded-2xl border border-[#F5D0A9] bg-[#FEF3E2] p-4 space-y-1 text-[18px] text-[#17201A]">
              <p className="font-bold">{t.crWaitingCardTitle}</p>
              {restriction.latestSafeDate && (
                <p>
                  {restriction.isCurrentlyRestricted
                    ? formatMessage(t.crDoNotHarvestBefore, { date: formatReadableDate(restriction.latestSafeDate) })
                    : formatMessage(t.crSafeToHarvestAfter, { date: formatReadableDate(restriction.latestSafeDate) })}
                </p>
              )}
              {restriction.hasUnknownWaitingPeriod && <p>{t.crUnknownWaitingWarn}</p>}
            </div>
          )}

          {/* Timeline */}
          <div className="space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crSectionTimeline}</h2>
            {selectedRecord.activities.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.crReportNoEntries}</p>
            ) : (
              <ul className="space-y-1.5 text-[18px] text-[#17201A]">
                {[...selectedRecord.activities]
                  .sort((a, b) => a.date.localeCompare(b.date))
                  .map((act) => (
                    <li key={act.id} className="border-b border-[#ECEFE9] pb-1.5">
                      <strong className="tabular-nums">{formatReadableDate(act.date)}</strong> — {activityLabel(act.type)}
                      {act.notes ? `: ${act.notes}` : ''}
                    </li>
                  ))}
              </ul>
            )}
          </div>

          {/* Problems / Linked Scans */}
          <div className="space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crReportProblems}</h2>
            {linkedScans.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.crReportNoEntries}</p>
            ) : (
              <ul className="space-y-1.5 text-[18px] text-[#17201A]">
                {linkedScans.map((scan) => (
                  <li key={scan.id} className="border-b border-[#ECEFE9] pb-1.5">
                    <strong>{scan.date}</strong> — {scan.problem} ({scan.problemType})
                    {scan.recoveryOutcome ? ` · ${resultLabel(scan.recoveryOutcome)}` : ''}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Treatments & Chemicals */}
          <div className="space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crReportChemicals}</h2>
            {selectedRecord.treatments.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.crReportNoEntries}</p>
            ) : (
              <div className="space-y-2">
                {selectedRecord.treatments.map((tr) => (
                  <div key={tr.id} className="rounded-xl border border-[#E2E7DF] p-3 text-[18px] text-[#17201A]">
                    <p className="font-bold">
                      {formatReadableDate(tr.date)} — {tr.activeIngredient}
                      {tr.brand ? ` (${tr.brand})` : ''}
                    </p>
                    <p>
                      {tr.amount} {tr.unit} · {methodLabel(tr.method)} · {tr.areaTreated || selectedRecord.sector}
                      {tr.costNaira !== undefined ? ` · ₦${tr.costNaira.toLocaleString('en-NG')}` : ''}
                    </p>
                    <p>
                      <strong>{t.crResultLabel}:</strong> {resultLabel(tr.result)}
                      {' · '}
                      <strong>{t.crWaitingDaysLabel}:</strong>{' '}
                      {tr.waitingDays !== null && tr.waitingDays !== undefined
                        ? `${tr.waitingDays}d${tr.safeHarvestDate ? ` (${formatReadableDate(tr.safeHarvestDate)})` : ''}`
                        : t.crUnknownValue}
                    </p>
                    {tr.notes && <p className="text-[#4C5950]">{tr.notes}</p>}
                  </div>
                ))}
                <p className="text-[18px] font-bold text-[#17201A] tabular-nums">
                  {t.crReportTotalCost}: ₦{totalCost.toLocaleString('en-NG')}
                </p>
              </div>
            )}
          </div>

          {/* Weekly Check-ins */}
          {chronologicalCheckIns.length > 0 && (
            <div className="space-y-2">
              <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crSectionCheckIns}</h2>
              <ul className="space-y-1.5 text-[18px] text-[#17201A]">
                {chronologicalCheckIns.map((ci) => (
                  <li key={ci.id} className="border-b border-[#ECEFE9] pb-1.5">
                    <strong className="tabular-nums">{formatReadableDate(ci.date)}</strong> — {ci.note || t.crUnknownValue}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Harvest */}
          <div className="space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.crSectionHarvest}</h2>
            {selectedRecord.harvests.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.crReportNoEntries}</p>
            ) : (
              <ul className="space-y-1.5 text-[18px] text-[#17201A]">
                {selectedRecord.harvests.map((h) => (
                  <li key={h.id} className="border-b border-[#ECEFE9] pb-1.5">
                    <strong className="tabular-nums">{formatReadableDate(h.date)}</strong> — {h.quantity} {h.unit} · {gradeLabel(h.qualityGrade)}
                    {h.losses ? ` · ${t.crLossesLabel}: ${h.losses}` : ''}
                    {h.notes ? ` · ${h.notes}` : ''}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </section>
    );
  }

  // ---------- NEW / EDIT FORM VIEW ----------
  if (view === 'form') {
    return (
      <section className="space-y-5 pb-8">
        <button
          type="button"
          onClick={() => setView(editingCropId ? 'detail' : 'list')}
          className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{editingCropId ? t.back : t.crBackToList}</span>
        </button>

        <h1 className="font-display text-[28px] sm:text-[32px] font-black text-[#17201A] leading-tight">
          {editingCropId ? t.crFormEditTitle : t.crFormCreateTitle}
        </h1>

        <form
          onSubmit={handleSaveCropForm}
          className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crCropLabel} *</span>
              <input
                type="text"
                value={fCrop}
                onChange={(e) => setFCrop(e.target.value)}
                placeholder={t.crCropPlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crVarietyLabel}</span>
              <input
                type="text"
                value={fVariety}
                onChange={(e) => setFVariety(e.target.value)}
                placeholder={t.crVarietyPlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crFarmLabel} *</span>
              <input
                type="text"
                value={fFarm}
                onChange={(e) => setFFarm(e.target.value)}
                placeholder={t.crFarmPlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crSectorLabel} *</span>
              <input
                type="text"
                value={fSector}
                onChange={(e) => setFSector(e.target.value)}
                placeholder="SEC-A1"
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crPlantingDateLabel} *</span>
              <input
                type="date"
                value={fPlantingDate}
                onChange={(e) => setFPlantingDate(e.target.value)}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crAreaLabel}</span>
              <input
                type="text"
                value={fArea}
                onChange={(e) => setFArea(e.target.value)}
                placeholder={t.crAreaPlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crSeedSourceLabel}</span>
              <input
                type="text"
                value={fSeedSource}
                onChange={(e) => setFSeedSource(e.target.value)}
                placeholder={t.crSeedSourcePlaceholder}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              />
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crSoilTypeLabel}</span>
              <select
                value={fSoil}
                onChange={(e) => setFSoil(e.target.value as SoilType)}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              >
                {SOIL_TYPES.map((s) => (
                  <option key={s} value={s}>{soilLabel(s)}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crWaterSourceLabel}</span>
              <select
                value={fWater}
                onChange={(e) => setFWater(e.target.value as WaterSource)}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              >
                {WATER_SOURCES.map((w) => (
                  <option key={w} value={w}>{waterLabel(w)}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1.5 block">
              <span className="text-[18px] font-bold text-[#17201A]">{t.crStageLabel}</span>
              <select
                value={fStage}
                onChange={(e) => setFStage(e.target.value as CropStage)}
                className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
              >
                {CROP_STAGES.map((st) => (
                  <option key={st} value={st}>{stageLabel(st)}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="space-y-2">
            <span className="block text-[18px] font-bold text-[#17201A]">{t.crCoverPhotoLabel}</span>
            <div className="flex flex-wrap items-center gap-4">
              {fCoverPhoto && (
                <img
                  src={fCoverPhoto}
                  alt={fCrop || 'Crop'}
                  className="h-20 w-20 rounded-2xl object-cover border border-[#D9DFD6]"
                />
              )}
              <label className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-[#F5F6F4] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer">
                <Camera className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.crUploadPhotoBtn}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => void handleCoverPhotoPick(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          {fFormError && (
            <p className="rounded-2xl bg-[#FEE2E2] p-4 text-[18px] font-bold text-[#991B1B]" role="alert">
              {fFormError}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-7 text-[20px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
            >
              {t.crSaveRecordBtn}
            </button>
            <button
              type="button"
              onClick={() => setView(editingCropId ? 'detail' : 'list')}
              className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-7 text-[20px] font-bold text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>
        </form>
      </section>
    );
  }

  // ---------- DETAIL VIEW ----------
  if (view === 'detail' && selectedRecord) {
    const rec = selectedRecord;
    const days = getDaysSincePlanting(rec.plantingDate);
    const restriction = getActiveHarvestRestriction(rec);
    const galleryItems = [...rec.checkIns]
      .filter((ci) => Boolean(ci.photoUrl || checkInPhotos[ci.id]))
      .sort((a, b) => a.date.localeCompare(b.date));
    const displayPhoto =
      rec.coverPhotoUrl ||
      (galleryItems.length > 0 ? checkInPhotos[galleryItems[galleryItems.length - 1].id] || galleryItems[galleryItems.length - 1].photoUrl : '') ||
      linkedScans[0]?.photoUrl ||
      '';

    return (
      <section className="space-y-6 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setView('list');
            }}
            className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.crBackToList}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenCodexForCrop && (
              <button
                type="button"
                onClick={() => onOpenCodexForCrop(rec.crop)}
                className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-[#E8F1EC] px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#D5E8DC] inline-flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="h-5 w-5 shrink-0 text-[#4D7C0F]" aria-hidden="true" />
                <span>{CODEX_UI[language].cropRecordOpenCodexBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setView('report')}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2.5 cursor-pointer"
            >
              <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.crCreateReportBtn}</span>
            </button>
          </div>
        </div>

        {renderLimitCard()}

        {notice && (
          <div role="status" className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] font-bold text-[#17201A]">
            {notice}
          </div>
        )}

        {/* Attached scan quick-link banner */}
        {attachedScan?.scanId &&
          !rec.linkedScanIds.includes(attachedScan.scanId) &&
          canEditRecord('crops_scans', rec.addedById, teamSession) && (
          <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[18px] font-bold text-[#17201A]">
              {formatMessage(t.crAttachedScanBanner, {
                crop: attachedScan.crop,
                problem: attachedScan.problem,
              })}
            </p>
            <button
              type="button"
              onClick={() => handleAttachScanToCrop(rec, attachedScan.scanId!)}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer shrink-0"
            >
              {t.crAttachToThisCropBtn}
            </button>
          </div>
        )}

        {/* Crop Summary Header Card */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row gap-5">
            {displayPhoto ? (
              <img
                src={displayPhoto}
                alt={rec.crop}
                className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover border border-[#D9DFD6] shrink-0"
              />
            ) : (
              <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
                <Leaf className="h-10 w-10 text-[#4D7C0F]" strokeWidth={1.6} aria-hidden="true" />
              </div>
            )}

            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] px-3 py-1 text-base font-bold text-[#4D7C0F]">
                  {rec.status === 'active' ? (
                    <Sprout className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Archive className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{rec.status === 'active' ? t.crStatusActive : t.crStatusPast}</span>
                </span>
                <span className="rounded-xl bg-[#ECEFE9] px-3 py-1 text-base font-bold text-[#17201A] tabular-nums">
                  {formatMessage(t.crDayCount, { days })}
                </span>
                <span className="rounded-xl bg-[#ECEFE9] px-3 py-1 text-base font-bold text-[#17201A]">
                  {stageLabel(rec.stage)}
                </span>
              </div>

              <h1 className="font-display text-[28px] sm:text-[32px] font-black text-[#17201A] leading-tight">
                {rec.crop}
                {rec.variety ? <span className="font-bold text-[#4C5950]"> ({rec.variety})</span> : null}
              </h1>
              <p className="text-[18px] text-[#4C5950]">
                {rec.farmName} · {rec.sector}
                {rec.areaOrPlants ? ` · ${rec.areaOrPlants}` : ''}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#ECEFE9] text-[18px]">
            <p className="text-[#17201A]">
              <span className="text-[#4C5950] block text-base">{t.crPlantingDateLabel}</span>
              <strong className="tabular-nums">{formatReadableDate(rec.plantingDate)}</strong>
            </p>
            <p className="text-[#17201A]">
              <span className="text-[#4C5950] block text-base">{t.crSeedSourceLabel}</span>
              <strong>{rec.seedSource || t.crUnknownValue}</strong>
            </p>
            <p className="text-[#17201A]">
              <span className="text-[#4C5950] block text-base">{t.crSoilTypeLabel}</span>
              <strong>{soilLabel(rec.soilType)}</strong>
            </p>
            <p className="text-[#17201A]">
              <span className="text-[#4C5950] block text-base">{t.crWaterSourceLabel}</span>
              <strong className="inline-flex items-center gap-1.5">
                <Droplets className="h-4 w-4 text-[#4D7C0F]" aria-hidden="true" />
                {waterLabel(rec.waterSource)}
              </strong>
            </p>
          </div>

          {/* Primary Action Buttons */}
          {(isOwner || canAddCrop) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {isOwner && (
            <button
              type="button"
              onClick={() => handleSellThisHarvest(rec)}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <ShoppingBasket className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.crSellHarvestBtn}</span>
            </button>
            )}

            {canAddCrop && (
            <button
              type="button"
              onClick={() => openNewCropForm(rec)}
              className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-6 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Copy className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.crStartLikeThisBtn}</span>
            </button>
            )}
          </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            {canEditRecord('crops_scans', rec.addedById, teamSession) && (
              <button
                type="button"
                onClick={() => openEditCropForm(rec)}
                className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
              >
              <Pencil className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.crEditDetailsBtn}</span>
            </button>
            )}

            {canEditRecord('crops_scans', rec.addedById, teamSession) && (rec.status === 'active' ? (
              <button
                type="button"
                onClick={() => {
                  closeCropRecord(userId, rec.id);
                  refreshState(rec.id);
                  flash(t.crClosedBanner);
                }}
                className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
              >
                <Archive className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.crCloseCropBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  reopenCropRecord(userId, rec.id);
                  refreshState(rec.id);
                  flash(t.crSavedToast);
                }}
                className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.crReopenCropBtn}</span>
              </button>
            ))}

            {canDeleteRecord('crops_scans', rec.addedById, teamSession) && (
            <button
              type="button"
              onClick={() => setPendingDelete({ kind: 'crop', crop: rec })}
              className="min-h-[56px] rounded-2xl border border-[#FECACA] bg-white px-5 text-[18px] font-bold text-[#991B1B] hover:bg-[#FEE2E2] inline-flex items-center gap-2 cursor-pointer"
            >
              <Trash2 className="h-5 w-5" aria-hidden="true" />
              <span>{t.crDeleteCropBtn}</span>
            </button>
            )}
          </div>
        </div>

        {/* Pre-harvest waiting period banner */}
        {(restriction.latestSafeDate || restriction.hasUnknownWaitingPeriod) && (
          <div className="rounded-3xl bg-[#FEF3E2] border border-[#F5D0A9] p-5 sm:p-6 space-y-2">
            <h2 className="font-display text-[22px] font-black text-[#17201A] flex items-center gap-2.5">
              <ShieldAlert className="h-6 w-6 text-[#B45309] shrink-0" aria-hidden="true" />
              <span>{t.crWaitingCardTitle}</span>
            </h2>
            {restriction.latestSafeDate && (
              <p className="text-[20px] font-bold text-[#17201A]">
                {restriction.isCurrentlyRestricted
                  ? formatMessage(t.crDoNotHarvestBefore, { date: formatReadableDate(restriction.latestSafeDate) })
                  : formatMessage(t.crSafeToHarvestAfter, { date: formatReadableDate(restriction.latestSafeDate) })}
              </p>
            )}
            {restriction.hasUnknownWaitingPeriod && (
              <p className="text-[18px] text-[#92400E] leading-relaxed">
                {t.crUnknownWaitingWarn}
              </p>
            )}
          </div>
        )}

        {/* TIMELINE OF ACTIVITIES */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeading title={t.crSectionTimeline} />
            {canAddCrop && (
            <button
              type="button"
              onClick={() => openActivityForm()}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>{t.crAddActivityBtn}</span>
            </button>
            )}
          </div>

          {showActForm && (
            <form onSubmit={handleSaveActivity} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crActivityTypeLabel}</span>
                  <select
                    value={actType}
                    onChange={(e) => setActType(e.target.value as ActivityType)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  >
                    {ACTIVITY_TYPES.map((a) => (
                      <option key={a} value={a}>{activityLabel(a)}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crActivityDateLabel}</span>
                  <input
                    type="date"
                    value={actDate}
                    onChange={(e) => setActDate(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
              </div>
              <label className="space-y-1.5 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.crActivityNotesLabel}</span>
                <textarea
                  value={actNotes}
                  onChange={(e) => setActNotes(e.target.value)}
                  rows={2}
                  className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px] text-[#17201A]"
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">
                  {t.crSaveEntryBtn}
                </button>
                <button type="button" onClick={() => setShowActForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer">
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {rec.activities.length === 0 ? (
            <p className="text-[18px] text-[#4C5950]">{t.crNoActivities}</p>
          ) : (
            <ul className="space-y-3">
              {rec.activities.map((act) => (
                <li key={act.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <p className="font-display text-[20px] font-bold text-[#17201A] flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-[#4D7C0F] shrink-0" aria-hidden="true" />
                      <span>{activityLabel(act.type)}</span>
                    </p>
                    <p className="text-base font-bold text-[#4C5950] tabular-nums">{formatReadableDate(act.date)}</p>
                    {act.notes && <p className="text-[18px] text-[#17201A]">{act.notes}</p>}
                    {act.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: act.addedByName })} · {act.date}</p>}
                  </div>
                  <div className="flex gap-2">
                    {canEditRecord('crops_scans', act.addedById, teamSession) && (
                    <button
                      type="button"
                      onClick={() => openActivityForm(act)}
                      className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-1.5 cursor-pointer"
                      aria-label={t.crEditBtn}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    )}
                    {canDeleteRecord('crops_scans', act.addedById, teamSession) && (
                    <button
                      type="button"
                      onClick={() => setPendingDelete({ kind: 'activity', id: act.id })}
                      className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] hover:bg-[#FEE2E2] inline-flex items-center gap-1.5 cursor-pointer"
                      aria-label={t.deleteLabel}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* WEEKLY CHECK-INS + GROWTH GALLERY */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeading title={t.crSectionCheckIns} />
            {canAddCrop && (
            <button
              type="button"
              onClick={() => openCheckInForm()}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>{t.crAddCheckInBtn}</span>
            </button>
            )}
          </div>

          {showChkForm && (
            <form onSubmit={(e) => void handleSaveCheckIn(e)} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crCheckInDateLabel}</span>
                  <input
                    type="date"
                    value={chkDate}
                    onChange={(e) => setChkDate(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>

                {!editChkId && (
                  <div className="space-y-1.5">
                    <span className="block text-[18px] font-bold text-[#17201A]">{t.crUploadPhotoBtn}</span>
                    <label className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer">
                      <Camera className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                      <span>{t.crUploadPhotoBtn}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handleCheckInPhotoPick(e.target.files?.[0])}
                      />
                    </label>
                  </div>
                )}
              </div>

              {chkThumb && (
                <img src={chkThumb} alt="Check-in preview" className="h-28 w-28 rounded-2xl object-cover border border-[#D9DFD6]" />
              )}

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="bee-chk-note" className="text-[18px] font-bold text-[#17201A]">
                    {t.crCheckInNoteLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    className={`min-h-[48px] rounded-xl border px-4 text-base font-bold inline-flex items-center gap-2 cursor-pointer ${
                      isListening
                        ? 'bg-[#FEE2E2] border-[#FECACA] text-[#991B1B]'
                        : 'bg-white border-[#D9DFD6] text-[#14532D]'
                    }`}
                  >
                    {isListening ? <MicOff className="h-4 w-4" aria-hidden="true" /> : <Mic className="h-4 w-4" aria-hidden="true" />}
                    <span>{isListening ? t.crStopSpeakBtn : t.crSpeakNoteBtn}</span>
                  </button>
                </div>
                {voiceMessage && <p className="text-base text-[#4C5950]">{voiceMessage}</p>}
                <textarea
                  id="bee-chk-note"
                  value={chkNote}
                  onChange={(e) => setChkNote(e.target.value)}
                  placeholder={t.crCheckInNotePlaceholder}
                  rows={2}
                  className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px] text-[#17201A]"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">
                  {t.crSaveEntryBtn}
                </button>
                <button type="button" onClick={() => setShowChkForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer">
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {rec.checkIns.length === 0 ? (
            <p className="text-[18px] text-[#4C5950]">{t.crNoCheckIns}</p>
          ) : (
            <ul className="space-y-3">
              {rec.checkIns.map((ci) => {
                const imgSrc = checkInPhotos[ci.id] || ci.photoUrl;
                return (
                  <li key={ci.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap sm:flex-nowrap items-start gap-4">
                    {imgSrc && (
                      <img src={imgSrc} alt={ci.date} className="h-20 w-20 rounded-xl object-cover border border-[#D9DFD6] shrink-0" />
                    )}
                    <div className="space-y-1 flex-1 min-w-0">
                      <p className="text-base font-bold text-[#4C5950] tabular-nums">{formatReadableDate(ci.date)}</p>
                      <p className="text-[18px] text-[#17201A]">{ci.note || t.crUnknownValue}</p>
                      {ci.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: ci.addedByName })} · {ci.date}</p>}
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('crops_scans', ci.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => openCheckInForm(ci)}
                        className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center cursor-pointer"
                        aria-label={t.crEditBtn}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                      {canDeleteRecord('crops_scans', ci.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => setPendingDelete({ kind: 'checkin', id: ci.id })}
                        className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] hover:bg-[#FEE2E2] inline-flex items-center cursor-pointer"
                        aria-label={t.deleteLabel}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Photo gallery for growth over time */}
          <div className="pt-3 border-t border-[#ECEFE9] space-y-3">
            <h3 className="font-display text-[20px] font-black text-[#17201A] flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.crGalleryTitle}</span>
            </h3>
            {galleryItems.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.crNoGalleryPhotos}</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {galleryItems.map((ci) => {
                  const src = checkInPhotos[ci.id] || ci.photoUrl!;
                  const dayNum = getDaysSincePlanting(rec.plantingDate, ci.date);
                  return (
                    <figure key={`gal_${ci.id}`} className="rounded-2xl border border-[#E2E7DF] overflow-hidden bg-[#F5F6F4]">
                      <img src={src} alt={ci.note || ci.date} className="w-full h-32 object-cover" />
                      <figcaption className="p-2 text-sm text-[#17201A]">
                        <span className="font-bold block tabular-nums">{formatMessage(t.crDayCount, { days: dayNum })}</span>
                        <span className="text-[#4C5950]">{formatReadableDate(ci.date)}</span>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* LINKED SCANS */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
          <SectionHeading title={t.crSectionScans} />
          <p className="text-[18px] text-[#4C5950]">{t.crLinkedScansHint}</p>
          {linkedScans.length === 0 ? (
            <p className="text-[18px] text-[#4C5950]">{t.crNoLinkedScans}</p>
          ) : (
            <ul className="space-y-3">
              {linkedScans.map((scan) => (
                <li key={scan.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {scan.photoUrl ? (
                      <img src={scan.photoUrl} alt={scan.problem} className="h-16 w-16 rounded-xl object-cover border border-[#D9DFD6] shrink-0" />
                    ) : (
                      <div className="h-16 w-16 rounded-xl bg-[#F0F9E4] flex items-center justify-center shrink-0">
                        <Leaf className="h-6 w-6 text-[#4D7C0F]" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display text-[20px] font-bold text-[#17201A] truncate">{scan.problem}</p>
                      <p className="text-base text-[#4C5950] tabular-nums">{scan.date} · {scan.sector}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenSavedScan(scan.id)}
                    className="min-h-[48px] rounded-xl border border-[#14532D] px-4 text-base font-bold text-[#14532D] hover:bg-[#E8F1EC] cursor-pointer"
                  >
                    {t.crOpenScanBtn}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* TREATMENTS */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeading title={t.crSectionTreatments} />
            {canAddCrop && (
            <button
              type="button"
              onClick={() => openTreatmentForm()}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>{t.crAddTreatmentBtn}</span>
            </button>
            )}
          </div>

          {showTrtForm && (
            <form onSubmit={handleSaveTreatment} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
              <div className="flex flex-wrap gap-3 items-center">
                <button
                  type="button"
                  onClick={handleUseLastScanTreatment}
                  className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] inline-flex items-center gap-2 cursor-pointer"
                >
                  <FlaskConical className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{t.crUseLastScanBtn}</span>
                </button>
              </div>
              {trtNotice && (
                <p className="rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] p-3 text-base font-bold text-[#17201A]">
                  {trtNotice}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crActiveIngredientLabel} *</span>
                  <input
                    type="text"
                    required
                    value={trtActive}
                    onChange={(e) => setTrtActive(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crBrandLabel}</span>
                  <input
                    type="text"
                    value={trtBrand}
                    onChange={(e) => setTrtBrand(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crAmountLabel}</span>
                  <input
                    type="text"
                    value={trtAmount}
                    onChange={(e) => setTrtAmount(e.target.value)}
                    placeholder="e.g. 30"
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crUnitLabel}</span>
                  <select
                    value={trtUnit}
                    onChange={(e) => setTrtUnit(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  >
                    {AMOUNT_UNITS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crMethodLabel}</span>
                  <select
                    value={trtMethod}
                    onChange={(e) => setTrtMethod(e.target.value as TreatmentMethod)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  >
                    {TREATMENT_METHODS.map((m) => (
                      <option key={m} value={m}>{methodLabel(m)}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crAreaTreatedLabel}</span>
                  <input
                    type="text"
                    value={trtArea}
                    onChange={(e) => setTrtArea(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crTreatmentDateLabel}</span>
                  <input
                    type="date"
                    value={trtDate}
                    onChange={(e) => setTrtDate(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crCostNairaLabel}</span>
                  <input
                    type="number"
                    min="0"
                    value={trtCost}
                    onChange={(e) => setTrtCost(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crWaitingDaysLabel}</span>
                  <input
                    type="number"
                    min="0"
                    value={trtWaitingDays}
                    onChange={(e) => setTrtWaitingDays(e.target.value)}
                    placeholder={t.crWaitingDaysHint}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                  <span className="text-sm text-[#4C5950] block">{t.crWaitingDaysHint}</span>
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crResultLabel}</span>
                  <select
                    value={trtResult}
                    onChange={(e) => setTrtResult(e.target.value as '' | TreatmentResult)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  >
                    <option value="">{t.crResultNotYet}</option>
                    {TREATMENT_RESULTS.map((r) => (
                      <option key={r} value={r}>{resultLabel(r)}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="space-y-1.5 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.crActivityNotesLabel}</span>
                <textarea
                  value={trtNotes}
                  onChange={(e) => setTrtNotes(e.target.value)}
                  rows={2}
                  className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px] text-[#17201A]"
                />
              </label>

              <div className="flex flex-wrap gap-3">
                <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">
                  {t.crSaveEntryBtn}
                </button>
                <button type="button" onClick={() => setShowTrtForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer">
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {rec.treatments.length === 0 ? (
            <p className="text-[18px] text-[#4C5950]">{t.crNoTreatments}</p>
          ) : (
            <ul className="space-y-3">
              {rec.treatments.map((tr) => (
                <li key={tr.id} className="rounded-2xl border border-[#E2E7DF] p-4 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 flex-1 min-w-0">
                      <p className="font-display text-[20px] font-bold text-[#17201A]">
                        {tr.activeIngredient}
                        {tr.brand ? ` (${tr.brand})` : ''}
                      </p>
                      <p className="text-[18px] text-[#17201A]">
                        {tr.amount} {tr.unit} · {methodLabel(tr.method)} · {tr.areaTreated || rec.sector}
                      </p>
                      <p className="text-base text-[#4C5950] tabular-nums">
                        {formatReadableDate(tr.date)}
                        {tr.costNaira !== undefined ? ` · ₦${tr.costNaira.toLocaleString('en-NG')}` : ''}
                      </p>
                      {tr.notes && <p className="text-[18px] text-[#17201A]">{tr.notes}</p>}
                      {tr.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: tr.addedByName })} · {tr.date}</p>}
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('crops_scans', tr.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => openTreatmentForm(tr)}
                        className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
                        aria-label={t.crEditBtn}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                      {canDeleteRecord('crops_scans', tr.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => setPendingDelete({ kind: 'treatment', id: tr.id })}
                        className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] hover:bg-[#FEE2E2] cursor-pointer"
                        aria-label={t.deleteLabel}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECEFE9] px-3 py-1 text-base font-bold text-[#17201A]">
                      {tr.result === 'recovered' ? (
                        <CheckCircle2 className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                      ) : tr.result === 'improving' ? (
                        <TrendingUp className="h-4 w-4 text-[#4D7C0F]" aria-hidden="true" />
                      ) : tr.result === 'not_improving' ? (
                        <XCircle className="h-4 w-4 text-[#991B1B]" aria-hidden="true" />
                      ) : (
                        <HelpCircle className="h-4 w-4 text-[#4C5950]" aria-hidden="true" />
                      )}
                      <span>{resultLabel(tr.result)}</span>
                    </span>

                    {tr.safeHarvestDate ? (
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-base font-bold text-[#92400E]">
                        <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                        <span>{formatMessage(t.crDoNotHarvestBefore, { date: formatReadableDate(tr.safeHarvestDate) })}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-base font-bold text-[#92400E]">
                        <HelpCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{t.crWaitingDaysLabel}: {t.crUnknownValue}</span>
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* HARVEST */}
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeading title={t.crSectionHarvest} />
            {canAddCrop && (
            <button
              type="button"
              onClick={() => openHarvestForm()}
              className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] inline-flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
              <span>{t.crAddHarvestBtn}</span>
            </button>
            )}
          </div>

          {showHrvForm && (
            <form onSubmit={handleSaveHarvest} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crHarvestDateLabel}</span>
                  <input
                    type="date"
                    value={hrvDate}
                    onChange={(e) => setHrvDate(e.target.value)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1.5 block">
                    <span className="text-[18px] font-bold text-[#17201A]">{t.crQuantityLabel} *</span>
                    <input
                      type="text"
                      required
                      value={hrvQty}
                      onChange={(e) => setHrvQty(e.target.value)}
                      className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                    />
                  </label>
                  <label className="space-y-1.5 block">
                    <span className="text-[18px] font-bold text-[#17201A]">{t.crUnitLabel}</span>
                    <select
                      value={hrvUnit}
                      onChange={(e) => setHrvUnit(e.target.value)}
                      className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-3 text-[18px] text-[#17201A]"
                    >
                      {HARVEST_UNITS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crQualityGradeLabel}</span>
                  <select
                    value={hrvGrade}
                    onChange={(e) => setHrvGrade(e.target.value as QualityGrade)}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  >
                    {QUALITY_GRADES.map((g) => (
                      <option key={g} value={g}>{gradeLabel(g)}</option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 block">
                  <span className="text-[18px] font-bold text-[#17201A]">{t.crLossesLabel}</span>
                  <input
                    type="text"
                    value={hrvLosses}
                    onChange={(e) => setHrvLosses(e.target.value)}
                    placeholder={t.crLossesPlaceholder}
                    className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
                  />
                </label>
              </div>

              <label className="space-y-1.5 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.crActivityNotesLabel}</span>
                <textarea
                  value={hrvNotes}
                  onChange={(e) => setHrvNotes(e.target.value)}
                  rows={2}
                  className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px] text-[#17201A]"
                />
              </label>

              <div className="flex flex-wrap gap-3">
                <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">
                  {t.crSaveEntryBtn}
                </button>
                <button type="button" onClick={() => setShowHrvForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer">
                  {t.cancel}
                </button>
              </div>
            </form>
          )}

          {rec.harvests.length === 0 ? (
            <p className="text-[18px] text-[#4C5950]">{t.crNoHarvests}</p>
          ) : (
            <div className="space-y-3">
              <ul className="space-y-3">
                {rec.harvests.map((h) => (
                  <li key={h.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-display text-[20px] font-bold text-[#17201A] flex items-center gap-2">
                        <Wheat className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                        <span>{h.quantity} {h.unit} · {gradeLabel(h.qualityGrade)}</span>
                      </p>
                      <p className="text-base text-[#4C5950] tabular-nums">
                        {formatReadableDate(h.date)}
                        {h.losses ? ` · ${t.crLossesLabel}: ${h.losses}` : ''}
                      </p>
                      {h.notes && <p className="text-[18px] text-[#17201A]">{h.notes}</p>}
                      {h.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: h.addedByName })} · {h.date}</p>}
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('crops_scans', h.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => openHarvestForm(h)}
                        className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 text-[#17201A] hover:bg-[#ECEFE9] cursor-pointer"
                        aria-label={t.crEditBtn}
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                      {canDeleteRecord('crops_scans', h.addedById, teamSession) && (
                      <button
                        type="button"
                        onClick={() => setPendingDelete({ kind: 'harvest', id: h.id })}
                        className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] hover:bg-[#FEE2E2] cursor-pointer"
                        aria-label={t.deleteLabel}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              {rec.status === 'active' && (
                <p className="text-[18px] text-[#4C5950]">{t.crCloseAfterHarvestHint}</p>
              )}
            </div>
          )}
        </div>

        <ConfirmDialog
          open={Boolean(pendingDelete)}
          title={pendingDelete?.kind === 'crop' ? t.crDeleteCropTitle : t.crDeleteEntryTitle}
          body={
            pendingDelete?.kind === 'crop'
              ? formatMessage(t.crDeleteCropBody, { crop: pendingDelete.crop.crop })
              : t.crDeleteEntryBody
          }
          confirmLabel={t.deleteLabel}
          cancelLabel={t.cancel}
          onConfirm={() => void handleConfirmDelete()}
          onCancel={() => setPendingDelete(null)}
        />
      </section>
    );
  }

  // ---------- LIST VIEW ----------
  return (
    <section className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2.5 cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.backToHome}</span>
        </button>

        {isOwner && records.length > 0 && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
            <span>{t.crExportCsvBtn}</span>
          </button>
        )}
      </div>

      <header className="space-y-2">
        <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
          {renderAccentTitle(t.crTitle, t.crTitleAccent)}
        </h1>
        <div className="h-1 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
        <p className="text-[18px] text-[#4C5950] leading-relaxed">{t.crSubtitle}</p>
      </header>

      {renderLimitCard()}

      {notice && (
        <div role="status" className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] font-bold text-[#17201A]">
          {notice}
        </div>
      )}

      {attachedScan && (
        <div className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] text-[#17201A]">
          <p className="font-bold">
            {formatMessage(t.crAttachedScanBanner, {
              crop: attachedScan.crop,
              problem: attachedScan.problem,
            })}
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-white border border-[#D9DFD6] p-1">
          <button
            type="button"
            onClick={() => setTab('active')}
            className={`min-h-[48px] rounded-xl px-5 text-[18px] font-bold cursor-pointer ${
              tab === 'active' ? 'bg-[#14532D] text-white' : 'text-[#4C5950] hover:text-[#17201A]'
            }`}
          >
            {t.crTabActive} ({activeRecords.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('past')}
            className={`min-h-[48px] rounded-xl px-5 text-[18px] font-bold cursor-pointer ${
              tab === 'past' ? 'bg-[#14532D] text-white' : 'text-[#4C5950] hover:text-[#17201A]'
            }`}
          >
            {t.crTabPast} ({pastRecords.length})
          </button>
        </div>

        {canAddCrop && (
          <button
            type="button"
            onClick={() => openNewCropForm()}
            disabled={!usage.canAdd}
            className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white hover:bg-[#0F3F22] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.crStartNewBtn}</span>
          </button>
        )}
      </div>

      {isOwner && peopleOptions.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white border border-[#E2E7DF] px-4 py-3">
          <label htmlFor="cr-person-filter" className="text-[18px] font-bold text-[#17201A] whitespace-nowrap">
            {t.tmFilterByPersonLabel}
          </label>
          <select
            id="cr-person-filter"
            value={personFilter}
            onChange={(e) => setPersonFilter(e.target.value)}
            className="min-h-[48px] rounded-xl border border-[#C9D2C5] bg-white px-4 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          >
            <option value="all">{t.tmFilterAllPeople}</option>
            {peopleOptions.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      )}

      {visibleRecords.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#E2E7DF] p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <div className="mx-auto max-w-sm">
            <AppPhoto
              src={IMAGES.farmField}
              alt={t.imgFarmField}
              width={800}
              height={500}
              aspectClass="aspect-[16/10]"
              roundedClass="rounded-2xl"
              fallbackIcon={ClipboardList}
              fallbackLabel={tab === 'active' ? t.crEmptyActiveTitle : t.crEmptyPastTitle}
            />
          </div>
          <h2 className="font-display text-[22px] font-black text-[#17201A]">
            {tab === 'active' ? t.crEmptyActiveTitle : t.crEmptyPastTitle}
          </h2>
          <p className="text-[18px] text-[#4C5950] max-w-md mx-auto">
            {tab === 'active' ? t.crEmptyActiveBody : t.crEmptyPastBody}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleRecords.map((rec) => {
            const days = getDaysSincePlanting(rec.plantingDate);
            const thumb = rec.coverPhotoUrl || rec.checkIns.find((c) => c.photoUrl)?.photoUrl || '';
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => {
                  const latest = getCropRecordById(userId, rec.id);
                  if (latest) {
                    setSelectedId(latest.id);
                    setView('detail');
                    window.scrollTo({ top: 0 });
                  }
                }}
                className="text-left rounded-3xl bg-white border border-[#E2E7DF] hover:border-[#84CC16] p-5 flex items-start gap-4 transition-colors cursor-pointer"
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={rec.crop}
                    className="h-20 w-20 rounded-2xl object-cover border border-[#D9DFD6] shrink-0"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
                    <Leaf className="h-8 w-8 text-[#4D7C0F]" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                )}

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#F0F9E4] px-2.5 py-0.5 text-sm font-bold text-[#4D7C0F]">
                      {rec.status === 'active' ? (
                        <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {rec.status === 'active' ? t.crStatusActive : t.crStatusPast}
                    </span>
                    <span className="text-sm font-bold text-[#4C5950] tabular-nums">
                      {formatMessage(t.crDayCount, { days })}
                    </span>
                  </div>
                  <h2 className="font-display text-[22px] font-black text-[#17201A] leading-tight truncate">
                    {rec.crop}
                    {rec.variety ? ` (${rec.variety})` : ''}
                  </h2>
                  <p className="text-[18px] text-[#4C5950] truncate">
                    {rec.farmName} · {rec.sector}
                  </p>
                  <p className="text-base font-bold text-[#14532D]">
                    {stageLabel(rec.stage)}
                  </p>
                  {rec.addedByName && (
                    <p className="text-sm font-bold text-[#4C5950]">
                      {formatMessage(t.tmAddedByLabel, { name: rec.addedByName })} · {rec.createdAt.slice(0, 10)}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
