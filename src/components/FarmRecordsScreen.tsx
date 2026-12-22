import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Banknote,
  Camera,
  CloudRain,
  Download,
  Hammer,
  Lightbulb,
  Lock,
  MapPin,
  Package,
  Pencil,
  Plus,
  Printer,
  Search,
  Sprout,
  Trash2,
  Unlock,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { verifyCurrentAccountPin } from '../lib/accountService';
import { NIGERIAN_STATES } from '../lib/constants';
import { SOIL_TYPES, WATER_SOURCES } from '../lib/cropRecordConfig';
import { listCropRecords, type CropRecord } from '../lib/cropRecordStorage';
import {
  EQUIPMENT_CONDITIONS,
  FARM_EVENT_TYPES,
  INPUT_CATEGORIES,
  LAND_TYPES,
  MONEY_CATEGORIES_IN,
  MONEY_CATEGORIES_OUT,
  type EquipmentCondition,
  type FarmEventType,
  type InputCategory,
  type LandType,
  type MoneyCategory,
  type MoneyKind,
} from '../lib/farmRecordsConfig';
import {
  addFarmEquipment,
  addFarmEvent,
  addFarmInput,
  addFarmMoneyEntry,
  addFarmPlot,
  addFarmWorkerEntry,
  buildFarmRecordsCsv,
  computeFarmSummaryStats,
  computeSeasonMoneyTotals,
  deleteFarmEquipment,
  deleteFarmEvent,
  deleteFarmInput,
  deleteFarmMoneyEntry,
  deleteFarmPlot,
  deleteFarmWorkerEntry,
  getFarmUsageStatus,
  getInputExpiryStatus,
  getPlotRotationSuggestion,
  isEquipmentServiceDueSoon,
  isInputLowStock,
  loadFarmRecords,
  saveFarmProfile,
  updateFarmEquipment,
  updateFarmEvent,
  updateFarmInput,
  updateFarmMoneyEntry,
  updateFarmPlot,
  updateFarmWorkerEntry,
  type FarmEquipmentItem,
  type FarmEventEntry,
  type FarmInputItem,
  type FarmMoneyEntry,
  type FarmPlot,
  type FarmRecordsData,
  type FarmWorkerEntry,
} from '../lib/farmRecordsStorage';
import { formatMessage, type Translations } from '../lib/i18n';
import { compressPhoto, createThumbnail } from '../lib/scanStorage';
import {
  canAdd,
  canDeleteRecord,
  canEditRecord,
  canView,
  logTeamActivity,
  type ActorInfo,
  type TeamSession,
} from '../lib/teamService';
import { ConfirmDialog } from './ConfirmDialog';
import { PinInput } from './PinInput';

interface FarmRecordsScreenProps {
  t: Translations;
  userId: string;
  isGuest: boolean;
  teamSession?: TeamSession | null;
  actor?: ActorInfo;
  onOpenTeam?: () => void;
  onBackToHome: () => void;
  onNotify?: (message: string) => void;
}

type PendingDelete =
  | { kind: 'plot'; id: string }
  | { kind: 'input'; id: string }
  | { kind: 'money'; id: string }
  | { kind: 'worker'; id: string }
  | { kind: 'equipment'; id: string }
  | { kind: 'event'; id: string };

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function fmtNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

function SectionCardHeader({
  icon: Icon,
  title,
  actionLabel,
  onAction,
  actionDisabled = false,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
          <Icon className="h-5 w-5 text-[#4D7C0F]" strokeWidth={1.8} aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-display text-[22px] sm:text-[24px] font-black tracking-tight text-[#17201A] leading-tight">
            {title}
          </h2>
          <div className="mt-1 h-1 w-10 rounded-full bg-[#84CC16]" aria-hidden="true" />
        </div>
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          disabled={actionDisabled}
          className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white hover:bg-[#0F3F22] disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2 cursor-pointer"
        >
          <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

export function FarmRecordsScreen({
  t,
  userId,
  isGuest,
  teamSession = null,
  actor,
  onOpenTeam,
  onBackToHome,
  onNotify,
}: FarmRecordsScreenProps) {
  const isOwner = !teamSession;
  const activeActor: ActorInfo = actor ?? {
    id: teamSession ? teamSession.memberId : userId,
    name: teamSession ? teamSession.memberName : 'Owner',
    role: teamSession ? teamSession.role : 'owner',
  };

  const canViewPlots = canView('plots', teamSession);
  const canAddPlots = canAdd('plots', teamSession);
  const canViewInputs = canView('inputs', teamSession);
  const canAddInputs = canAdd('inputs', teamSession);
  const canViewMoney = canView('money', teamSession);
  const canAddMoney = canAdd('money', teamSession);
  const canViewWorkers = canView('workers', teamSession);
  const canAddWorkers = canAdd('workers', teamSession);
  const canViewEquipment = canView('equipment', teamSession);
  const canAddEquipment = canAdd('equipment', teamSession);
  const canViewEvents = canView('events', teamSession);
  const canAddEvents = canAdd('events', teamSession);
  const canViewCrops = canView('crops_scans', teamSession);

  const [data, setData] = useState<FarmRecordsData>(() => loadFarmRecords(userId));
  const [usage, setUsage] = useState(() => getFarmUsageStatus(userId));
  const [cropRecords, setCropRecords] = useState<CropRecord[]>(() => listCropRecords(userId));
  const [searchQuery, setSearchQuery] = useState('');
  const [personFilter, setPersonFilter] = useState('all');
  const [showPrintView, setShowPrintView] = useState(false);
  const [notice, setNotice] = useState('');
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);

  // Money PIN lock state (always locked on entry for owner; bypassed only if owner explicitly granted Money access to a team member)
  const [moneyUnlocked, setMoneyUnlocked] = useState(!isOwner && canViewMoney);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [pinChecking, setPinChecking] = useState(false);

  // 1. Farm Profile Form
  const [editingProfile, setEditingProfile] = useState(false);
  const [pfName, setPfName] = useState(data.profile.farmName);
  const [pfState, setPfState] = useState(data.profile.state);
  const [pfLga, setPfLga] = useState(data.profile.lga);
  const [pfCommunity, setPfCommunity] = useState(data.profile.community);
  const [pfArea, setPfArea] = useState(data.profile.totalAreaHa !== null ? String(data.profile.totalAreaHa) : '');
  const [pfLand, setPfLand] = useState<LandType>(data.profile.landType);
  const [pfSoil, setPfSoil] = useState(data.profile.soilType || 'loam');
  const [pfWater, setPfWater] = useState(data.profile.waterSource || 'rain');
  const [pfPhoto, setPfPhoto] = useState(data.profile.photoUrl || '');

  // 2. Plot Form
  const [showPlotForm, setShowPlotForm] = useState(false);
  const [editPlotId, setEditPlotId] = useState<string | null>(null);
  const [plSector, setPlSector] = useState('SEC-A1');
  const [plSize, setPlSize] = useState('');
  const [plCurrent, setPlCurrent] = useState('');
  const [plLast, setPlLast] = useState('');
  const [plSeasons, setPlSeasons] = useState('1');

  // 3. Input / Stock Form
  const [showInputForm, setShowInputForm] = useState(false);
  const [editInputId, setEditInputId] = useState<string | null>(null);
  const [inCat, setInCat] = useState<InputCategory>('fertilizer');
  const [inName, setInName] = useState('');
  const [inSupplier, setInSupplier] = useState('');
  const [inDate, setInDate] = useState(todayIso());
  const [inQtyBought, setInQtyBought] = useState('');
  const [inQtyLeft, setInQtyLeft] = useState('');
  const [inUnit, setInUnit] = useState('kg');
  const [inPrice, setInPrice] = useState('');
  const [inEst, setInEst] = useState(false);
  const [inExpiry, setInExpiry] = useState('');

  // 4. Money Form
  const [showMoneyForm, setShowMoneyForm] = useState(false);
  const [editMoneyId, setEditMoneyId] = useState<string | null>(null);
  const [mnKind, setMnKind] = useState<MoneyKind>('out');
  const [mnDate, setMnDate] = useState(todayIso());
  const [mnCat, setMnCat] = useState<MoneyCategory>('fertilizer');
  const [mnCrop, setMnCrop] = useState('');
  const [mnAmount, setMnAmount] = useState('');
  const [mnEst, setMnEst] = useState(false);
  const [mnReceipt, setMnReceipt] = useState('');
  const [mnNotes, setMnNotes] = useState('');

  // 5. Worker Form
  const [showWorkerForm, setShowWorkerForm] = useState(false);
  const [editWorkerId, setEditWorkerId] = useState<string | null>(null);
  const [wkName, setWkName] = useState('');
  const [wkTasks, setWkTasks] = useState('');
  const [wkDays, setWkDays] = useState('1');
  const [wkPaid, setWkPaid] = useState('');
  const [wkOwed, setWkOwed] = useState('');
  const [wkEst, setWkEst] = useState(false);
  const [wkDate, setWkDate] = useState(todayIso());

  // 6. Equipment Form
  const [showEqForm, setShowEqForm] = useState(false);
  const [editEqId, setEditEqId] = useState<string | null>(null);
  const [eqName, setEqName] = useState('');
  const [eqBought, setEqBought] = useState(todayIso());
  const [eqCond, setEqCond] = useState<EquipmentCondition>('good');
  const [eqService, setEqService] = useState('');

  // 7. Event Form
  const [showEventForm, setShowEventForm] = useState(false);
  const [editEventId, setEditEventId] = useState<string | null>(null);
  const [evType, setEvType] = useState<FarmEventType>('rainfall');
  const [evDate, setEvDate] = useState(todayIso());
  const [evPlots, setEvPlots] = useState('');
  const [evPhoto, setEvPhoto] = useState('');
  const [evNotes, setEvNotes] = useState('');

  useEffect(() => {
    const loaded = loadFarmRecords(userId);
    setData(loaded);
    setUsage(getFarmUsageStatus(userId));
    setCropRecords(listCropRecords(userId));
    setMoneyUnlocked(!isOwner && canViewMoney);
  }, [userId, isOwner, canViewMoney]);

  const refresh = () => {
    setData(loadFarmRecords(userId));
    setUsage(getFarmUsageStatus(userId));
    setCropRecords(listCropRecords(userId));
  };

  const flash = (msg: string) => {
    setNotice(msg);
    onNotify?.(msg);
    window.setTimeout(() => setNotice(''), 3500);
  };

  const pickPhotoThumb = async (file?: File | null): Promise<string> => {
    if (!file) return '';
    try {
      const comp = await compressPhoto(file);
      return await createThumbnail(comp.dataUrl);
    } catch {
      return '';
    }
  };

  // Labels
  const landLabel = (l: LandType) =>
    l === 'owned' ? t.frLandOwned : l === 'rented' ? t.frLandRented : l === 'family' ? t.frLandFamily : t.frLandShared;

  const inputCatLabel = (c: InputCategory) => {
    switch (c) {
      case 'seed': return t.frCatSeed;
      case 'fertilizer': return t.frCatFertilizer;
      case 'chemical': return t.frCatChemical;
      case 'tool': return t.frCatTool;
      case 'fuel': return t.frCatFuel;
      default: return t.frCatOther;
    }
  };

  const moneyCatLabel = (c: MoneyCategory) => {
    switch (c) {
      case 'crop_sale': return t.frMcCropSale;
      case 'other_income': return t.frMcOtherIncome;
      case 'seed': return t.frCatSeed;
      case 'fertilizer': return t.frCatFertilizer;
      case 'chemical': return t.frCatChemical;
      case 'labour': return t.frMcLabour;
      case 'fuel_transport': return t.frMcFuelTransport;
      case 'rent_fees': return t.frMcRentFees;
      case 'equipment': return t.frMcEquipment;
      default: return t.frMcOtherExpense;
    }
  };

  const condLabel = (c: EquipmentCondition) =>
    c === 'good' ? t.frCondGood : c === 'fair' ? t.frCondFair : t.frCondNeedsRepair;

  const eventLabel = (e: FarmEventType) => {
    switch (e) {
      case 'rainfall': return t.frEvtRainfall;
      case 'drought': return t.frEvtDrought;
      case 'flood': return t.frEvtFlood;
      case 'pests': return t.frEvtPests;
      default: return t.frEvtOther;
    }
  };

  const soilLabel = (s: string) => {
    switch (s) {
      case 'loam': return t.crSoilLoam;
      case 'clay': return t.crSoilClay;
      case 'sandy': return t.crSoilSandy;
      case 'silt': return t.crSoilSilt;
      case 'mixed': return t.crSoilMixed;
      default: return t.crSoilUnknown;
    }
  };

  const waterLabel = (w: string) => {
    switch (w) {
      case 'rain': return t.crWaterRain;
      case 'well': return t.crWaterWell;
      case 'borehole': return t.crWaterBorehole;
      default: return t.crWaterRiver;
    }
  };

  // Summary & totals
  const summary = useMemo(() => computeFarmSummaryStats(data, cropRecords), [data, cropRecords]);
  const seasonTotals = useMemo(
    () => computeSeasonMoneyTotals(data.money, data.profile.totalAreaHa),
    [data.money, data.profile.totalAreaHa],
  );

  // People list for owner filter
  const peopleOptions = useMemo(() => {
    const seen = new Map<string, string>();
    const collect = (items: { addedById?: string; addedByName?: string }[]) => {
      for (const item of items) {
        if (item.addedById && item.addedByName) {
          seen.set(item.addedById, item.addedByName);
        }
      }
    };
    collect(data.plots);
    collect(data.inputs);
    collect(data.money);
    collect(data.workers);
    collect(data.equipment);
    collect(data.events);
    return Array.from(seen.entries()).map(([id, name]) => ({ id, name }));
  }, [data]);

  // Search + person filtering
  const q = searchQuery.trim().toLowerCase();
  const match = (...parts: (string | number | undefined)[]) =>
    !q || parts.some((p) => String(p ?? '').toLowerCase().includes(q));
  const matchPerson = (addedById?: string) =>
    !isOwner || personFilter === 'all' || addedById === personFilter;

  const filteredPlots = useMemo(
    () =>
      canViewPlots
        ? data.plots.filter((p) => matchPerson(p.addedById) && match(p.sector, p.size, p.currentCrop, p.lastCrop, p.addedByName))
        : [],
    [data.plots, q, canViewPlots, personFilter, isOwner],
  );
  const filteredInputs = useMemo(
    () =>
      canViewInputs
        ? data.inputs.filter((i) => matchPerson(i.addedById) && match(i.name, i.supplier, i.category, i.date, i.addedByName))
        : [],
    [data.inputs, q, canViewInputs, personFilter, isOwner],
  );
  const filteredMoney = useMemo(
    () =>
      canViewMoney && moneyUnlocked
        ? data.money.filter((m) => matchPerson(m.addedById) && match(m.category, m.crop, m.notes, m.date, m.season, m.addedByName))
        : [],
    [data.money, q, canViewMoney, moneyUnlocked, personFilter, isOwner],
  );
  const filteredWorkers = useMemo(
    () =>
      canViewWorkers
        ? data.workers.filter((w) => matchPerson(w.addedById) && match(w.name, w.tasks, w.date, w.addedByName))
        : [],
    [data.workers, q, canViewWorkers, personFilter, isOwner],
  );
  const filteredEquipment = useMemo(
    () =>
      canViewEquipment
        ? data.equipment.filter((e) => matchPerson(e.addedById) && match(e.name, e.condition, e.dateBought, e.addedByName))
        : [],
    [data.equipment, q, canViewEquipment, personFilter, isOwner],
  );
  const filteredEvents = useMemo(
    () =>
      canViewEvents
        ? data.events.filter((ev) => matchPerson(ev.addedById) && match(ev.type, ev.notes, ev.date, ev.affectedPlots.join(' '), ev.addedByName))
        : [],
    [data.events, q, canViewEvents, personFilter, isOwner],
  );

  const searchHasAnyMatch =
    !q ||
    filteredPlots.length +
      filteredInputs.length +
      filteredMoney.length +
      filteredWorkers.length +
      filteredEquipment.length +
      filteredEvents.length >
      0;

  // ---------- PIN unlock ----------
  const handleUnlockMoney = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinChecking(true);
    setPinError('');
    const result = await verifyCurrentAccountPin(userId, pinInput);
    setPinChecking(false);
    if (result === 'ok' || result === 'no_pin') {
      setMoneyUnlocked(true);
      setPinInput('');
    } else {
      setPinError(t.frMoneyPinWrong);
    }
  };

  // ---------- Quick add templates ----------
  const applyTemplate = (tpl: 'bought_fertilizer' | 'paid_worker' | 'sold_crop') => {
    if (!usage.canAdd) {
      flash(formatMessage(t.frLimitReachedBody, { limit: usage.limit }));
      return;
    }
    if (tpl === 'bought_fertilizer') {
      setEditInputId(null);
      setInCat('fertilizer');
      setInName('NPK 15-15-15');
      setInSupplier('');
      setInDate(todayIso());
      setInQtyBought('1');
      setInQtyLeft('1');
      setInUnit('bags');
      setInPrice('');
      setInEst(false);
      setInExpiry('');
      setShowInputForm(true);
      document.getElementById('fr-sec-inputs')?.scrollIntoView({ behavior: 'smooth' });
    } else if (tpl === 'paid_worker') {
      setEditWorkerId(null);
      setWkName('');
      setWkTasks('');
      setWkDays('1');
      setWkPaid('');
      setWkOwed('0');
      setWkEst(false);
      setWkDate(todayIso());
      setShowWorkerForm(true);
      document.getElementById('fr-sec-workers')?.scrollIntoView({ behavior: 'smooth' });
    } else if (tpl === 'sold_crop') {
      setEditMoneyId(null);
      setMnKind('in');
      setMnCat('crop_sale');
      setMnDate(todayIso());
      setMnCrop('');
      setMnAmount('');
      setMnEst(false);
      setMnReceipt('');
      setMnNotes('');
      setShowMoneyForm(true);
      document.getElementById('fr-sec-money')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ---------- Export CSV (safe, omits Money if locked) ----------
  const handleExportCsv = () => {
    const safeData: FarmRecordsData = moneyUnlocked ? data : { ...data, money: [] };
    const csv = buildFarmRecordsCsv(safeData);
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bee-farm-records-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    flash(t.frExportedNote);
  };

  // ---------- Save Handlers ----------
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const areaNum = pfArea.trim() ? Number(pfArea) : null;
    saveFarmProfile(userId, {
      farmName: pfName.trim(),
      state: pfState,
      lga: pfLga.trim(),
      community: pfCommunity.trim(),
      totalAreaHa: areaNum !== null && Number.isFinite(areaNum) && areaNum >= 0 ? areaNum : null,
      landType: pfLand,
      soilType: pfSoil,
      waterSource: pfWater,
      photoUrl: pfPhoto || undefined,
    });
    setEditingProfile(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSavePlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plSector.trim()) return;
    const seasonsNum = Math.max(1, Number.parseInt(plSeasons || '1', 10) || 1);
    if (editPlotId) {
      updateFarmPlot(userId, editPlotId, {
        sector: plSector,
        size: plSize,
        currentCrop: plCurrent,
        lastCrop: plLast,
        seasonsOfCurrentCrop: seasonsNum,
      });
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'plots',
        summary: `updated plot ${plSector.trim().toUpperCase()}`,
      });
    } else {
      const res = addFarmPlot(userId, {
        sector: plSector,
        size: plSize,
        currentCrop: plCurrent,
        lastCrop: plLast,
        seasonsOfCurrentCrop: seasonsNum,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'plots',
        summary: `added plot ${res.data.sector}${res.data.currentCrop ? ` (${res.data.currentCrop})` : ''}`,
      });
    }
    setShowPlotForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSaveInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inName.trim()) return;
    const qtyB = Math.max(0, Number(inQtyBought) || 0);
    const qtyL = inQtyLeft.trim() !== '' ? Math.max(0, Number(inQtyLeft) || 0) : qtyB;
    const price = Math.max(0, Number(inPrice) || 0);
    if (editInputId) {
      updateFarmInput(userId, editInputId, {
        category: inCat,
        name: inName,
        supplier: inSupplier,
        date: inDate,
        quantityBought: qtyB,
        quantityLeft: qtyL,
        unit: inUnit,
        priceNaira: price,
        isEstimate: inEst,
        expiryDate: inExpiry || undefined,
      });
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'inputs',
        summary: `updated stock ${inName.trim()}`,
      });
    } else {
      const res = addFarmInput(userId, {
        category: inCat,
        name: inName,
        supplier: inSupplier,
        date: inDate,
        quantityBought: qtyB,
        quantityLeft: qtyL,
        unit: inUnit,
        priceNaira: price,
        isEstimate: inEst,
        expiryDate: inExpiry || undefined,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'inputs',
        summary: `added input ${res.data.name} (${qtyB} ${inUnit})`,
      });
    }
    setShowInputForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSaveMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Math.max(0, Number(mnAmount) || 0);
    if (amt <= 0) return;
    if (editMoneyId) {
      updateFarmMoneyEntry(userId, editMoneyId, {
        kind: mnKind,
        date: mnDate,
        category: mnCat,
        crop: mnCrop,
        amountNaira: amt,
        isEstimate: mnEst,
        receiptPhotoUrl: mnReceipt || undefined,
        notes: mnNotes,
      });
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'money',
        summary: `updated ${mnKind === 'in' ? 'income' : 'expense'} (${fmtNaira(amt)})`,
      });
    } else {
      const res = addFarmMoneyEntry(userId, {
        kind: mnKind,
        date: mnDate,
        category: mnCat,
        crop: mnCrop,
        amountNaira: amt,
        isEstimate: mnEst,
        receiptPhotoUrl: mnReceipt || undefined,
        notes: mnNotes,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'money',
        summary: `added ${mnKind === 'in' ? 'income' : 'expense'} (${fmtNaira(amt)})`,
      });
    }
    setShowMoneyForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSaveWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wkName.trim()) return;
    const payload = {
      name: wkName,
      tasks: wkTasks,
      daysWorked: Math.max(0, Number(wkDays) || 0),
      wagesPaidNaira: Math.max(0, Number(wkPaid) || 0),
      wagesOwedNaira: Math.max(0, Number(wkOwed) || 0),
      isEstimate: wkEst,
      date: wkDate,
    };
    if (editWorkerId) {
      updateFarmWorkerEntry(userId, editWorkerId, payload);
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'workers',
        summary: `updated worker entry for ${wkName.trim()}`,
      });
    } else {
      const res = addFarmWorkerEntry(userId, {
        ...payload,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'workers',
        summary: `added worker entry for ${res.data.name}`,
      });
    }
    setShowWorkerForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSaveEquipment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eqName.trim()) return;
    const payload = {
      name: eqName,
      dateBought: eqBought,
      condition: eqCond,
      nextServiceDate: eqService || undefined,
    };
    if (editEqId) {
      updateFarmEquipment(userId, editEqId, payload);
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'equipment',
        summary: `updated equipment ${eqName.trim()}`,
      });
    } else {
      const res = addFarmEquipment(userId, {
        ...payload,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'equipment',
        summary: `added equipment ${res.data.name}`,
      });
    }
    setShowEqForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const affectedPlots = evPlots
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const payload = {
      type: evType,
      date: evDate,
      affectedPlots,
      photoUrl: evPhoto || undefined,
      notes: evNotes,
    };
    if (editEventId) {
      updateFarmEvent(userId, editEventId, payload);
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'edited',
        section: 'events',
        summary: `updated ${evType} event`,
      });
    } else {
      const res = addFarmEvent(userId, {
        ...payload,
        addedById: activeActor.id,
        addedByName: activeActor.name,
      });
      if (!res.ok) {
        setUsage(res.usage);
        flash(formatMessage(t.frLimitReachedBody, { limit: res.usage.limit }));
        return;
      }
      logTeamActivity(userId, {
        actorId: activeActor.id,
        actorName: activeActor.name,
        actorRole: activeActor.role,
        action: 'added',
        section: 'events',
        summary: `added ${evType} event${affectedPlots.length ? ` on ${affectedPlots.join(', ')}` : ''}`,
      });
    }
    setShowEventForm(false);
    refresh();
    flash(t.frSavedToast);
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'plot') deleteFarmPlot(userId, pendingDelete.id);
    else if (pendingDelete.kind === 'input') deleteFarmInput(userId, pendingDelete.id);
    else if (pendingDelete.kind === 'money') deleteFarmMoneyEntry(userId, pendingDelete.id);
    else if (pendingDelete.kind === 'worker') deleteFarmWorkerEntry(userId, pendingDelete.id);
    else if (pendingDelete.kind === 'equipment') deleteFarmEquipment(userId, pendingDelete.id);
    else if (pendingDelete.kind === 'event') deleteFarmEvent(userId, pendingDelete.id);
    logTeamActivity(userId, {
      actorId: activeActor.id,
      actorName: activeActor.name,
      actorRole: activeActor.role,
      action: 'deleted',
      section: pendingDelete.kind === 'plot' ? 'plots' : pendingDelete.kind === 'input' ? 'inputs' : pendingDelete.kind === 'money' ? 'money' : pendingDelete.kind === 'worker' ? 'workers' : pendingDelete.kind === 'equipment' ? 'equipment' : 'events',
      summary: `removed a ${pendingDelete.kind} entry`,
    });
    setPendingDelete(null);
    refresh();
    flash(t.recordDeleted);
  };

  // Title helper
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

  // ---------- Printable Summary View ----------
  if (showPrintView) {
    return (
      <section className="space-y-6 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={() => setShowPrintView(false)}
            className="min-h-[56px] rounded-2xl bg-white border border-[#D9DFD6] px-5 text-[18px] font-bold text-[#17201A] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span>{t.frPrintCloseBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[20px] font-bold text-white inline-flex items-center gap-2 cursor-pointer"
          >
            <Printer className="h-5 w-5" aria-hidden="true" />
            <span>{t.crReportPrintBtn}</span>
          </button>
        </div>

        <article className="rounded-3xl bg-white border border-[#E2E7DF] p-6 sm:p-8 space-y-6 print:border-0 print:rounded-none print:p-0">
          <header className="border-b border-[#E2E7DF] pb-4">
            <p className="text-base font-bold text-[#4D7C0F]">BEE — Botanical Edge Engine</p>
            <h1 className="font-display text-[28px] sm:text-[32px] font-black text-[#17201A]">
              {t.frPrintTitle}: {data.profile.farmName || t.frTitle}
            </h1>
            <p className="text-[18px] text-[#4C5950]">
              {[data.profile.community, data.profile.lga, data.profile.state].filter(Boolean).join(', ')}
            </p>
          </header>

          <div className="space-y-1 text-[18px] text-[#17201A]">
            <h2 className="font-display text-[22px] font-black">{t.frSecPlots}</h2>
            {data.plots.length === 0 ? <p className="text-[#4C5950]">{t.frNoPlots}</p> : data.plots.map((p) => (
              <p key={p.id}>{p.sector} — {p.currentCrop || '—'} ({p.size || '—'})</p>
            ))}
          </div>

          <div className="space-y-1 text-[18px] text-[#17201A]">
            <h2 className="font-display text-[22px] font-black">{t.frSecInputs}</h2>
            {data.inputs.length === 0 ? <p className="text-[#4C5950]">{t.frNoInputs}</p> : data.inputs.map((i) => (
              <p key={i.id}>{i.name} — {i.quantityLeft}/{i.quantityBought} {i.unit} · {fmtNaira(i.priceNaira)}</p>
            ))}
          </div>

          {moneyUnlocked && (
            <div className="space-y-1 text-[18px] text-[#17201A]">
              <h2 className="font-display text-[22px] font-black">{t.frSecMoney}</h2>
              {seasonTotals.map((s) => (
                <p key={s.season}>
                  <strong>{s.season}:</strong> {t.frMoneyKindIn} {fmtNaira(s.moneyIn)} · {t.frMoneyKindOut} {fmtNaira(s.moneyOut)} · {s.profitLoss >= 0 ? t.frProfitLabel : t.frLossLabel} {fmtNaira(Math.abs(s.profitLoss))}
                </p>
              ))}
            </div>
          )}

          <div className="space-y-1 text-[18px] text-[#17201A]">
            <h2 className="font-display text-[22px] font-black">{t.frSecWorkers}</h2>
            {data.workers.length === 0 ? <p className="text-[#4C5950]">{t.frNoWorkers}</p> : data.workers.map((w) => (
              <p key={w.id}>{w.name} — {w.tasks} ({w.daysWorked}d) · {fmtNaira(w.wagesPaidNaira)} paid, {fmtNaira(w.wagesOwedNaira)} owed</p>
            ))}
          </div>

          <div className="space-y-1 text-[18px] text-[#17201A]">
            <h2 className="font-display text-[22px] font-black">{t.frSecEquipment}</h2>
            {data.equipment.length === 0 ? <p className="text-[#4C5950]">{t.frNoEquipment}</p> : data.equipment.map((e) => (
              <p key={e.id}>{e.name} — {condLabel(e.condition)}{e.nextServiceDate ? ` · ${t.frNextServiceLabel}: ${e.nextServiceDate}` : ''}</p>
            ))}
          </div>

          <div className="space-y-1 text-[18px] text-[#17201A]">
            <h2 className="font-display text-[22px] font-black">{t.frSecEvents}</h2>
            {data.events.length === 0 ? <p className="text-[#4C5950]">{t.frNoEvents}</p> : data.events.map((ev) => (
              <p key={ev.id}>{ev.date} — {eventLabel(ev.type)} ({ev.affectedPlots.join(', ')}) {ev.notes || ''}</p>
            ))}
          </div>
        </article>
      </section>
    );
  }

  // ---------- Free Limit Card ----------
  const barColor =
    usage.reminderLevel === 'limit'
      ? 'bg-[#991B1B]'
      : usage.reminderLevel === 'urgent'
        ? 'bg-[#B45309]'
        : 'bg-[#84CC16]';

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

        {isOwner && (
          <div className="flex flex-wrap gap-2">
            {onOpenTeam && (
              <button
                type="button"
                onClick={onOpenTeam}
                className="min-h-[56px] rounded-2xl border-2 border-[#14532D] bg-[#F0F9E4] px-5 text-[18px] font-bold text-[#14532D] hover:bg-[#E4F4CD] inline-flex items-center gap-2 cursor-pointer"
              >
                <Users className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.tmOpenBtn}</span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-[#D9EDB8] px-2 py-0.5 text-xs font-black text-[#4D7C0F]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>{t.proLabel}</span>
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportCsv}
              className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
            >
              <Download className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.frExportCsvBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPrintView(true)}
              className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
            >
              <Printer className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.frPrintSummaryBtn}</span>
            </button>
          </div>
        )}
      </div>

      <header className="space-y-2">
        <h1 className="font-display text-[30px] sm:text-[36px] font-black tracking-tight text-[#17201A] leading-tight">
          {renderAccentTitle(t.frTitle, t.frTitleAccent)}
        </h1>
        <div className="h-1 w-16 rounded-full bg-[#84CC16]" aria-hidden="true" />
        <p className="text-[18px] text-[#4C5950] leading-relaxed">{t.frSubtitle}</p>
      </header>

      {/* Free limit card (owner only) */}
      {isOwner && (
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-[20px] sm:text-[22px] font-black text-[#17201A] tabular-nums">
              {formatMessage(t.frLimitCounter, { left: usage.remaining, limit: usage.limit })}
            </p>
            <span className="text-base font-bold text-[#4C5950] tabular-nums">
              {usage.used}/{usage.limit}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-[#ECEFE9] overflow-hidden" role="progressbar" aria-valuenow={usage.remaining} aria-valuemin={0} aria-valuemax={usage.limit}>
            <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${usage.limit > 0 ? Math.min(100, (usage.remaining / usage.limit) * 100) : 0}%` }} />
          </div>
          {usage.reminderLevel === 'gentle' && (
            <p className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-3.5 text-[18px] text-[#17201A] flex items-start gap-2.5">
              <AlertTriangle className="h-5 w-5 text-[#4D7C0F] shrink-0 mt-1" aria-hidden="true" />
              <span>{formatMessage(t.frLimitGentleReminder, { left: usage.remaining })}</span>
            </p>
          )}
          {usage.reminderLevel === 'urgent' && (
            <p className="rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] p-3.5 text-[18px] font-bold text-[#92400E] flex items-start gap-2.5">
              <AlertTriangle className="h-5 w-5 text-[#B45309] shrink-0 mt-1" aria-hidden="true" />
              <span>{formatMessage(t.frLimitUrgentReminder, { left: usage.remaining })}</span>
            </p>
          )}
          {usage.reminderLevel === 'limit' && (
            <div className="rounded-2xl bg-[#FEF3E2] border border-[#F5D0A9] p-4 space-y-1.5">
              <p className="font-display text-[20px] font-black text-[#17201A] flex items-center gap-2">
                <Lock className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
                <span>{t.frLimitReachedTitle}</span>
              </p>
              <p className="text-[18px] text-[#17201A]">{formatMessage(t.frLimitReachedBody, { limit: usage.limit })}</p>
            </div>
          )}
        </div>
      )}

      {notice && (
        <div role="status" className="rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] p-4 text-[18px] font-bold text-[#17201A]">
          {notice}
        </div>
      )}

      {/* Top Summary Card */}
      <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-4">
        <h2 className="font-display text-[22px] font-black text-[#17201A]">{t.frSummaryTitle}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {canViewCrops && (
            <div className="rounded-2xl bg-[#F5F6F4] p-4">
              <p className="text-base text-[#4C5950]">{t.frSumActiveCrops}</p>
              <p className="font-display text-[28px] font-black text-[#17201A] tabular-nums">{summary.activeCropsCount}</p>
            </div>
          )}
          {canViewMoney && (
            <>
              <div className="rounded-2xl bg-[#F5F6F4] p-4">
                <p className="text-base text-[#4C5950]">{t.frSumMoneyIn}</p>
                <p className="font-display text-[22px] font-black text-[#14532D] tabular-nums">
                  {moneyUnlocked ? fmtNaira(summary.moneyInThisMonth) : '••••'}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F6F4] p-4">
                <p className="text-base text-[#4C5950]">{t.frSumMoneyOut}</p>
                <p className="font-display text-[22px] font-black text-[#17201A] tabular-nums">
                  {moneyUnlocked ? fmtNaira(summary.moneyOutThisMonth) : '••••'}
                </p>
              </div>
            </>
          )}
          {canViewInputs && (
            <div className="rounded-2xl bg-[#F5F6F4] p-4">
              <p className="text-base text-[#4C5950]">{t.frSumLowStock}</p>
              <p className="font-display text-[28px] font-black text-[#17201A] tabular-nums">{summary.lowStockCount}</p>
            </div>
          )}
          {(canViewWorkers || canViewEquipment) && (
            <div className="rounded-2xl bg-[#F5F6F4] p-4">
              <p className="text-base text-[#4C5950]">{t.frSumTasksDue}</p>
              <p className="font-display text-[28px] font-black text-[#17201A] tabular-nums">{summary.tasksDueCount}</p>
            </div>
          )}
        </div>
        {isOwner && !moneyUnlocked && (
          <p className="text-base text-[#4C5950] flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-[#4D7C0F]" aria-hidden="true" />
            <span>{t.frSumLockedHint}</span>
          </p>
        )}
      </div>

      {/* Fast-add templates (only for permitted sections) */}
      {(canAddInputs || canAddWorkers || canAddMoney) && (
        <div className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-3">
          <p className="font-display text-[20px] font-black text-[#17201A]">{t.frFastTemplatesTitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {canAddInputs && (
              <button
                type="button"
                onClick={() => applyTemplate('bought_fertilizer')}
                disabled={!usage.canAdd}
                className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Package className="h-5 w-5" aria-hidden="true" />
                <span>{t.frTplBoughtFertilizer}</span>
              </button>
            )}
            {canAddWorkers && (
              <button
                type="button"
                onClick={() => applyTemplate('paid_worker')}
                disabled={!usage.canAdd}
                className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Users className="h-5 w-5" aria-hidden="true" />
                <span>{t.frTplPaidWorker}</span>
              </button>
            )}
            {canAddMoney && (
              <button
                type="button"
                onClick={() => applyTemplate('sold_crop')}
                disabled={!usage.canAdd}
                className="min-h-[56px] rounded-2xl border border-[#14532D] bg-white px-4 text-[18px] font-bold text-[#14532D] hover:bg-[#E8F1EC] disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Banknote className="h-5 w-5" aria-hidden="true" />
                <span>{t.frTplSoldCrop}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Search bar + owner filter by person */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="h-5 w-5 text-[#4C5950] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.frSearchPlaceholder}
            className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white pl-12 pr-24 text-[18px] text-[#17201A] focus:outline-none focus:ring-2 focus:ring-[#14532D]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[40px] px-3 rounded-xl text-base font-bold text-[#14532D] hover:bg-[#ECEFE9] inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{t.frSearchClear}</span>
            </button>
          )}
        </div>
        {isOwner && peopleOptions.length > 0 && (
          <label className="sm:w-64 shrink-0 block">
            <span className="sr-only">{t.tmFilterByPersonLabel}</span>
            <select
              value={personFilter}
              onChange={(e) => setPersonFilter(e.target.value)}
              aria-label={t.tmFilterByPersonLabel}
              className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px] text-[#17201A]"
            >
              <option value="all">{t.tmFilterAllPeople}</option>
              {peopleOptions.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {q && !searchHasAnyMatch && (
        <p className="rounded-2xl bg-white border border-[#E2E7DF] p-5 text-[18px] text-[#4C5950]">
          {t.frSearchEmpty}
        </p>
      )}

      {/* 1. FARM PROFILE */}
      <section className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5 text-[#4D7C0F]" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A]">{t.frSecProfile}</h2>
              <div className="mt-1 h-1 w-10 rounded-full bg-[#84CC16]" aria-hidden="true" />
            </div>
          </div>
          {isOwner && !editingProfile && (
            <button
              type="button"
              onClick={() => {
                setPfName(data.profile.farmName);
                setPfState(data.profile.state);
                setPfLga(data.profile.lga);
                setPfCommunity(data.profile.community);
                setPfArea(data.profile.totalAreaHa !== null ? String(data.profile.totalAreaHa) : '');
                setPfLand(data.profile.landType);
                setPfSoil(data.profile.soilType || 'loam');
                setPfWater(data.profile.waterSource || 'rain');
                setPfPhoto(data.profile.photoUrl || '');
                setEditingProfile(true);
              }}
              className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold text-[#17201A] hover:bg-[#ECEFE9] inline-flex items-center gap-2 cursor-pointer"
            >
              <Pencil className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.frEditProfileBtn}</span>
            </button>
          )}
        </div>

        {editingProfile ? (
          <form onSubmit={handleSaveProfile} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frFarmNameLabel}</span>
                <input type="text" value={pfName} onChange={(e) => setPfName(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" />
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frStateLabel}</span>
                <select value={pfState} onChange={(e) => setPfState(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">
                  <option value="">—</option>
                  {NIGERIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frLgaLabel}</span>
                <input type="text" value={pfLga} onChange={(e) => setPfLga(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" />
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frCommunityLabel}</span>
                <input type="text" value={pfCommunity} onChange={(e) => setPfCommunity(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" />
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frTotalAreaHaLabel}</span>
                <input type="number" step="0.01" min="0" value={pfArea} onChange={(e) => setPfArea(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" />
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frLandTypeLabel}</span>
                <select value={pfLand} onChange={(e) => setPfLand(e.target.value as LandType)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">
                  {LAND_TYPES.map((l) => <option key={l} value={l}>{landLabel(l)}</option>)}
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frSoilLabel}</span>
                <select value={pfSoil} onChange={(e) => setPfSoil(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">
                  {SOIL_TYPES.map((s) => <option key={s} value={s}>{soilLabel(s)}</option>)}
                </select>
              </label>
              <label className="space-y-1 block">
                <span className="text-[18px] font-bold text-[#17201A]">{t.frWaterLabel}</span>
                <select value={pfWater} onChange={(e) => setPfWater(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">
                  {WATER_SOURCES.map((w) => <option key={w} value={w}>{waterLabel(w)}</option>)}
                </select>
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {pfPhoto && <img src={pfPhoto} alt="Farm" className="h-16 w-16 rounded-xl object-cover border border-[#D9DFD6]" />}
              <label className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer">
                <Camera className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.frPhotoBtn}</span>
                <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const p = await pickPhotoThumb(e.target.files?.[0]); if (p) setPfPhoto(p); }} />
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveProfileBtn}</button>
              <button type="button" onClick={() => setEditingProfile(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold text-[#17201A] cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row gap-4 text-[18px] text-[#17201A]">
            {data.profile.photoUrl && (
              <img src={data.profile.photoUrl} alt={data.profile.farmName || 'Farm'} className="h-24 w-24 rounded-2xl object-cover border border-[#D9DFD6] shrink-0" />
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 flex-1">
              <p><span className="text-[#4C5950]">{t.frFarmNameLabel}:</span> <strong>{data.profile.farmName || '—'}</strong></p>
              <p><span className="text-[#4C5950]">{t.frStateLabel}:</span> <strong>{[data.profile.community, data.profile.lga, data.profile.state].filter(Boolean).join(', ') || '—'}</strong></p>
              <p><span className="text-[#4C5950]">{t.frTotalAreaHaLabel}:</span> <strong className="tabular-nums">{data.profile.totalAreaHa !== null ? `${data.profile.totalAreaHa} ha` : '—'}</strong></p>
              <p><span className="text-[#4C5950]">{t.frLandTypeLabel}:</span> <strong>{landLabel(data.profile.landType)}</strong></p>
              <p><span className="text-[#4C5950]">{t.frSoilLabel}:</span> <strong>{soilLabel(data.profile.soilType)}</strong></p>
              <p><span className="text-[#4C5950]">{t.frWaterLabel}:</span> <strong>{waterLabel(data.profile.waterSource)}</strong></p>
            </div>
          </div>
        )}
      </section>

      {/* 2. PLOTS */}
      {canViewPlots && (
      <section id="fr-sec-plots" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <SectionCardHeader
          icon={Sprout}
          title={t.frSecPlots}
          actionLabel={canAddPlots ? t.frAddPlotBtn : undefined}
          actionDisabled={!usage.canAdd}
          onAction={() => {
            setEditPlotId(null);
            setPlSector('SEC-A1');
            setPlSize('');
            setPlCurrent('');
            setPlLast('');
            setPlSeasons('1');
            setShowPlotForm(true);
          }}
        />
        {showPlotForm && (
          <form onSubmit={handleSavePlot} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPlotSectorLabel} *</span><input type="text" required value={plSector} onChange={(e) => setPlSector(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPlotSizeLabel}</span><input type="text" value={plSize} onChange={(e) => setPlSize(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPlotCurrentCropLabel}</span><input type="text" value={plCurrent} onChange={(e) => setPlCurrent(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPlotLastCropLabel}</span><input type="text" value={plLast} onChange={(e) => setPlLast(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPlotSeasonsLabel}</span><input type="number" min="1" value={plSeasons} onChange={(e) => setPlSeasons(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
              <button type="button" onClick={() => setShowPlotForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        )}
        {filteredPlots.length === 0 ? (
          <p className="text-[18px] text-[#4C5950]">{t.frNoPlots}</p>
        ) : (
          <ul className="space-y-3">
            {filteredPlots.map((p: FarmPlot) => {
              const suggestion = getPlotRotationSuggestion(p, cropRecords);
              return (
                <li key={p.id} className="rounded-2xl border border-[#E2E7DF] p-4 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-0.5 text-[18px]">
                      <p className="font-display text-[20px] font-black text-[#17201A]">{p.sector}{p.size ? ` · ${p.size}` : ''}</p>
                      <p className="text-[#17201A]">{t.frPlotCurrentCropLabel}: <strong>{p.currentCrop || '—'}</strong> · {t.frPlotLastCropLabel}: <strong>{p.lastCrop || '—'}</strong></p>
                      {p.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: p.addedByName })} · {p.createdAt.slice(0, 10)}</p>}
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('plots', p.addedById, teamSession) && (
                        <button type="button" onClick={() => { setEditPlotId(p.id); setPlSector(p.sector); setPlSize(p.size); setPlCurrent(p.currentCrop); setPlLast(p.lastCrop); setPlSeasons(String(p.seasonsOfCurrentCrop || 1)); setShowPlotForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                      {canDeleteRecord('plots', p.addedById, teamSession) && (
                        <button type="button" onClick={() => setPendingDelete({ kind: 'plot', id: p.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                    </div>
                  </div>
                  {suggestion && (
                    <p className="rounded-xl bg-[#F0F9E4] border border-[#D9EDB8] p-3 text-[18px] text-[#17201A] flex items-start gap-2">
                      <Lightbulb className="h-5 w-5 text-[#4D7C0F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>{t.frSuggestionTag}:</strong>{' '}
                        {formatMessage(suggestion.kind === 'consider_legume' ? t.frSuggestLegume : t.frSuggestRotate, {
                          crop: suggestion.crop,
                          seasons: suggestion.seasons,
                        })}
                      </span>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
      )}

      {/* 3. INPUTS AND STOCK */}
      {canViewInputs && (
      <section id="fr-sec-inputs" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <SectionCardHeader
          icon={Package}
          title={t.frSecInputs}
          actionLabel={canAddInputs ? t.frAddInputBtn : undefined}
          actionDisabled={!usage.canAdd}
          onAction={() => {
            setEditInputId(null);
            setInCat('fertilizer');
            setInName('');
            setInSupplier('');
            setInDate(todayIso());
            setInQtyBought('');
            setInQtyLeft('');
            setInUnit('kg');
            setInPrice('');
            setInEst(false);
            setInExpiry('');
            setShowInputForm(true);
          }}
        />
        {showInputForm && (
          <form onSubmit={handleSaveInput} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frInputCategoryLabel}</span><select value={inCat} onChange={(e) => setInCat(e.target.value as InputCategory)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">{INPUT_CATEGORIES.map((c) => <option key={c} value={c}>{inputCatLabel(c)}</option>)}</select></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frInputNameLabel} *</span><input type="text" required value={inName} onChange={(e) => setInName(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frSupplierLabel}</span><input type="text" value={inSupplier} onChange={(e) => setInSupplier(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDateLabel}</span><input type="date" value={inDate} onChange={(e) => setInDate(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frQtyBoughtLabel}</span><input type="number" step="0.01" min="0" value={inQtyBought} onChange={(e) => setInQtyBought(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frQtyLeftLabel}</span><input type="number" step="0.01" min="0" value={inQtyLeft} onChange={(e) => setInQtyLeft(e.target.value)} placeholder={inQtyBought} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.crUnitLabel}</span><input type="text" value={inUnit} onChange={(e) => setInUnit(e.target.value)} placeholder="kg, bags, L, ml" className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frPriceNairaLabel}</span><input type="number" min="0" value={inPrice} onChange={(e) => setInPrice(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frExpiryDateLabel}</span><input type="date" value={inExpiry} onChange={(e) => setInExpiry(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="inline-flex items-center gap-3 pt-4 cursor-pointer"><input type="checkbox" checked={inEst} onChange={(e) => setInEst(e.target.checked)} className="h-6 w-6 accent-[#14532D]" /><span className="text-[18px] font-bold">{t.frEstimateLabel}</span></label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
              <button type="button" onClick={() => setShowInputForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        )}
        {filteredInputs.length === 0 ? (
          <p className="text-[18px] text-[#4C5950]">{t.frNoInputs}</p>
        ) : (
          <ul className="space-y-3">
            {filteredInputs.map((item: FarmInputItem) => {
              const low = isInputLowStock(item);
              const exp = getInputExpiryStatus(item);
              return (
                <li key={item.id} className="rounded-2xl border border-[#E2E7DF] p-4 space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-0.5 text-[18px]">
                      <p className="font-display text-[20px] font-black text-[#17201A]">
                        {item.name} <span className="text-base font-bold text-[#4C5950]">({inputCatLabel(item.category)})</span>
                      </p>
                      <p className="tabular-nums">{t.frQtyLeftLabel}: <strong>{item.quantityLeft} / {item.quantityBought} {item.unit}</strong> · {fmtNaira(item.priceNaira)} {item.isEstimate ? `(${t.frEstimateBadge})` : ''}</p>
                      <p className="text-base text-[#4C5950]">{item.supplier ? `${item.supplier} · ` : ''}{item.date}{item.expiryDate ? ` · ${t.frExpiryDateLabel}: ${item.expiryDate}` : ''}</p>
                      {item.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: item.addedByName })} · {item.date}</p>}
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('inputs', item.addedById, teamSession) && (
                        <button type="button" onClick={() => { setEditInputId(item.id); setInCat(item.category); setInName(item.name); setInSupplier(item.supplier); setInDate(item.date); setInQtyBought(String(item.quantityBought)); setInQtyLeft(String(item.quantityLeft)); setInUnit(item.unit); setInPrice(String(item.priceNaira)); setInEst(Boolean(item.isEstimate)); setInExpiry(item.expiryDate || ''); setShowInputForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                      {canDeleteRecord('inputs', item.addedById, teamSession) && (
                        <button type="button" onClick={() => setPendingDelete({ kind: 'input', id: item.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                    </div>
                  </div>
                  {(low || exp === 'soon' || exp === 'expired') && (
                    <div className="flex flex-wrap gap-2">
                      {low && <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-base font-bold text-[#92400E]"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{t.frLowStockWarn}</span>}
                      {exp === 'soon' && <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-base font-bold text-[#92400E]"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{t.frExpirySoonWarn}</span>}
                      {exp === 'expired' && <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEE2E2] border border-[#FECACA] px-3 py-1 text-base font-bold text-[#991B1B]"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{t.frExpiredWarn}</span>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
      )}

      {/* 4. MONEY (PIN PROTECTED for owner; completely hidden from team unless explicitly granted) */}
      {canViewMoney && (
      <section id="fr-sec-money" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#F0F9E4] border border-[#D9EDB8] flex items-center justify-center shrink-0">
              <Wallet className="h-5 w-5 text-[#4D7C0F]" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-[22px] sm:text-[24px] font-black text-[#17201A]">{t.frSecMoney}</h2>
              <div className="mt-1 h-1 w-10 rounded-full bg-[#84CC16]" aria-hidden="true" />
            </div>
          </div>

          {moneyUnlocked && (
            <div className="flex flex-wrap gap-2">
              {isOwner && (
                <button type="button" onClick={() => { setMoneyUnlocked(false); setShowMoneyForm(false); }} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] px-4 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer">
                  <Lock className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                  <span>{t.frMoneyLockBtn}</span>
                </button>
              )}
              {canAddMoney && (
              <button
                type="button"
                disabled={!usage.canAdd}
                onClick={() => {
                  setEditMoneyId(null);
                  setMnKind('out');
                  setMnCat('fertilizer');
                  setMnDate(todayIso());
                  setMnCrop('');
                  setMnAmount('');
                  setMnEst(false);
                  setMnReceipt('');
                  setMnNotes('');
                  setShowMoneyForm(true);
                }}
                className="min-h-[56px] rounded-2xl bg-[#14532D] px-5 text-[18px] font-bold text-white disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
                <span>{t.frAddMoneyBtn}</span>
              </button>
              )}
            </div>
          )}
        </div>

        {!moneyUnlocked ? (
          <div className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-5 space-y-4">
            <p className="font-display text-[20px] font-black text-[#17201A] flex items-center gap-2">
              <Lock className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
              <span>{t.frMoneyPinTitle}</span>
            </p>
            {isGuest ? (
              <div className="space-y-3">
                <p className="text-[18px] text-[#4C5950]">{t.frMoneyGuestNote}</p>
                <button
                  type="button"
                  onClick={() => setMoneyUnlocked(true)}
                  className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white inline-flex items-center gap-2 cursor-pointer"
                >
                  <Unlock className="h-5 w-5" aria-hidden="true" />
                  <span>{t.frMoneyGuestUnlockBtn}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => void handleUnlockMoney(e)} className="space-y-4 max-w-sm">
                <p className="text-[18px] text-[#4C5950]">{t.frMoneyPinBody}</p>
                <PinInput
                  id="fr-money-pin"
                  label={t.frMoneyPinLabel}
                  value={pinInput}
                  onChange={(v) => { setPinInput(v); setPinError(''); }}
                  error={pinError}
                  showLabel={t.show}
                  hideLabel={t.hide}
                />
                <button
                  type="submit"
                  disabled={pinChecking || pinInput.length !== 4}
                  className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Unlock className="h-5 w-5" aria-hidden="true" />
                  <span>{t.frMoneyUnlockBtn}</span>
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {showMoneyForm && (
              <form onSubmit={handleSaveMoney} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
                <div className="flex gap-2">
                  <button type="button" onClick={() => { setMnKind('in'); setMnCat('crop_sale'); }} className={`min-h-[48px] rounded-xl px-5 text-[18px] font-bold border cursor-pointer ${mnKind === 'in' ? 'bg-[#14532D] text-white border-[#14532D]' : 'bg-white text-[#17201A] border-[#D9DFD6]'}`}>{t.frMoneyKindIn}</button>
                  <button type="button" onClick={() => { setMnKind('out'); setMnCat('fertilizer'); }} className={`min-h-[48px] rounded-xl px-5 text-[18px] font-bold border cursor-pointer ${mnKind === 'out' ? 'bg-[#14532D] text-white border-[#14532D]' : 'bg-white text-[#17201A] border-[#D9DFD6]'}`}>{t.frMoneyKindOut}</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frMoneyAmountLabel} *</span><input type="number" required min="1" value={mnAmount} onChange={(e) => setMnAmount(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
                  <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDateLabel}</span><input type="date" value={mnDate} onChange={(e) => setMnDate(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
                  <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frMoneyCategoryLabel}</span><select value={mnCat} onChange={(e) => setMnCat(e.target.value as MoneyCategory)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">{(mnKind === 'in' ? MONEY_CATEGORIES_IN : MONEY_CATEGORIES_OUT).map((c) => <option key={c} value={c}>{moneyCatLabel(c)}</option>)}</select></label>
                  <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frMoneyCropLabel}</span><input type="text" value={mnCrop} onChange={(e) => setMnCrop(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
                </div>
                <label className="inline-flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={mnEst} onChange={(e) => setMnEst(e.target.checked)} className="h-6 w-6 accent-[#14532D]" /><span className="text-[18px] font-bold">{t.frEstimateLabel}</span></label>
                <div className="flex flex-wrap items-center gap-3">
                  {mnReceipt && <img src={mnReceipt} alt="Receipt" className="h-16 w-16 rounded-xl object-cover border border-[#D9DFD6]" />}
                  <label className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer">
                    <Camera className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                    <span>{t.frReceiptPhotoLabel}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const p = await pickPhotoThumb(e.target.files?.[0]); if (p) setMnReceipt(p); }} />
                  </label>
                </div>
                <textarea value={mnNotes} onChange={(e) => setMnNotes(e.target.value)} placeholder={t.frNotesLabel} rows={2} className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px]" />
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
                  <button type="button" onClick={() => setShowMoneyForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
                </div>
              </form>
            )}

            {/* Totals per season */}
            {seasonTotals.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-display text-[20px] font-black text-[#17201A]">{t.frSeasonTotalsTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {seasonTotals.map((s) => (
                    <div key={s.season} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-1 text-[18px]">
                      <p className="font-display font-black text-[#17201A]">{s.season}</p>
                      <p className="tabular-nums">{t.frMoneyKindIn}: <strong className="text-[#14532D]">{fmtNaira(s.moneyIn)}</strong> · {t.frMoneyKindOut}: <strong>{fmtNaira(s.moneyOut)}</strong></p>
                      <p className="tabular-nums">
                        {s.profitLoss >= 0 ? t.frProfitLabel : t.frLossLabel}:{' '}
                        <strong className={s.profitLoss >= 0 ? 'text-[#14532D]' : 'text-[#991B1B]'}>{fmtNaira(Math.abs(s.profitLoss))}</strong>
                        {s.costPerHectare !== null ? ` · ${t.frCostPerHaLabel}: ${fmtNaira(s.costPerHectare)}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredMoney.length === 0 ? (
              <p className="text-[18px] text-[#4C5950]">{t.frNoMoney}</p>
            ) : (
              <ul className="space-y-3">
                {filteredMoney.map((m: FarmMoneyEntry) => (
                  <li key={m.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {m.receiptPhotoUrl && <img src={m.receiptPhotoUrl} alt="Receipt" className="h-14 w-14 rounded-xl object-cover border border-[#D9DFD6] shrink-0" />}
                      <div className="text-[18px]">
                        <p className="font-display text-[20px] font-black text-[#17201A] tabular-nums">
                          {m.kind === 'in' ? '+' : '-'}{fmtNaira(m.amountNaira)}{' '}
                          <span className="text-base font-bold text-[#4C5950]">({moneyCatLabel(m.category)})</span>
                          {m.isEstimate && <span className="ml-2 text-sm font-bold text-[#4D7C0F]">{t.frEstimateBadge}</span>}
                        </p>
                        <p className="text-base text-[#4C5950] tabular-nums">{m.date} · {m.season}{m.crop ? ` · ${m.crop}` : ''}</p>
                        {m.notes && <p className="text-[18px] text-[#17201A]">{m.notes}</p>}
                        {m.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: m.addedByName })} · {m.date}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {canEditRecord('money', m.addedById, teamSession) && (
                        <button type="button" onClick={() => { setEditMoneyId(m.id); setMnKind(m.kind); setMnDate(m.date); setMnCat(m.category); setMnCrop(m.crop); setMnAmount(String(m.amountNaira)); setMnEst(Boolean(m.isEstimate)); setMnReceipt(m.receiptPhotoUrl || ''); setMnNotes(m.notes || ''); setShowMoneyForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                      {canDeleteRecord('money', m.addedById, teamSession) && (
                        <button type="button" onClick={() => setPendingDelete({ kind: 'money', id: m.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>
      )}

      {/* 5. WORKERS */}
      {canViewWorkers && (
      <section id="fr-sec-workers" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <SectionCardHeader
          icon={Users}
          title={t.frSecWorkers}
          actionLabel={canAddWorkers ? t.frAddWorkerBtn : undefined}
          actionDisabled={!usage.canAdd}
          onAction={() => { setEditWorkerId(null); setWkName(''); setWkTasks(''); setWkDays('1'); setWkPaid(''); setWkOwed(''); setWkEst(false); setWkDate(todayIso()); setShowWorkerForm(true); }}
        />
        {showWorkerForm && (
          <form onSubmit={handleSaveWorker} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frWorkerNameLabel} *</span><input type="text" required value={wkName} onChange={(e) => setWkName(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frWorkerTasksLabel}</span><input type="text" value={wkTasks} onChange={(e) => setWkTasks(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDaysWorkedLabel}</span><input type="number" min="0" step="0.5" value={wkDays} onChange={(e) => setWkDays(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDateLabel}</span><input type="date" value={wkDate} onChange={(e) => setWkDate(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frWagesPaidLabel}</span><input type="number" min="0" value={wkPaid} onChange={(e) => setWkPaid(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frWagesOwedLabel}</span><input type="number" min="0" value={wkOwed} onChange={(e) => setWkOwed(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
            </div>
            <label className="inline-flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={wkEst} onChange={(e) => setWkEst(e.target.checked)} className="h-6 w-6 accent-[#14532D]" /><span className="text-[18px] font-bold">{t.frEstimateLabel}</span></label>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
              <button type="button" onClick={() => setShowWorkerForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        )}
        {filteredWorkers.length === 0 ? (
          <p className="text-[18px] text-[#4C5950]">{t.frNoWorkers}</p>
        ) : (
          <ul className="space-y-3">
            {filteredWorkers.map((w: FarmWorkerEntry) => (
              <li key={w.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3 text-[18px]">
                <div>
                  <p className="font-display text-[20px] font-black text-[#17201A]">{w.name} {w.isEstimate && <span className="text-sm font-bold text-[#4D7C0F]">{t.frEstimateBadge}</span>}</p>
                  <p>{w.tasks} · <span className="tabular-nums">{w.daysWorked}d · {w.date}</span></p>
                  <p className="tabular-nums text-base text-[#4C5950]">
                    {t.frWagesPaidLabel}: <strong className="text-[#14532D]">{fmtNaira(w.wagesPaidNaira)}</strong>
                    {w.wagesOwedNaira > 0 && <> · {t.frWagesOwedLabel}: <strong className="text-[#92400E]">{fmtNaira(w.wagesOwedNaira)}</strong></>}
                  </p>
                  {w.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: w.addedByName })} · {w.date}</p>}
                </div>
                <div className="flex gap-2">
                  {canEditRecord('workers', w.addedById, teamSession) && (
                    <button type="button" onClick={() => { setEditWorkerId(w.id); setWkName(w.name); setWkTasks(w.tasks); setWkDays(String(w.daysWorked)); setWkPaid(String(w.wagesPaidNaira)); setWkOwed(String(w.wagesOwedNaira)); setWkEst(Boolean(w.isEstimate)); setWkDate(w.date); setShowWorkerForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                  )}
                  {canDeleteRecord('workers', w.addedById, teamSession) && (
                    <button type="button" onClick={() => setPendingDelete({ kind: 'worker', id: w.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      )}

      {/* 6. EQUIPMENT */}
      {canViewEquipment && (
      <section id="fr-sec-equipment" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <SectionCardHeader
          icon={Hammer}
          title={t.frSecEquipment}
          actionLabel={canAddEquipment ? t.frAddEquipmentBtn : undefined}
          actionDisabled={!usage.canAdd}
          onAction={() => { setEditEqId(null); setEqName(''); setEqBought(todayIso()); setEqCond('good'); setEqService(''); setShowEqForm(true); }}
        />
        {showEqForm && (
          <form onSubmit={handleSaveEquipment} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frEqNameLabel} *</span><input type="text" required value={eqName} onChange={(e) => setEqName(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDateBoughtLabel}</span><input type="date" value={eqBought} onChange={(e) => setEqBought(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frConditionLabel}</span><select value={eqCond} onChange={(e) => setEqCond(e.target.value as EquipmentCondition)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">{EQUIPMENT_CONDITIONS.map((c) => <option key={c} value={c}>{condLabel(c)}</option>)}</select></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frNextServiceLabel}</span><input type="date" value={eqService} onChange={(e) => setEqService(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
              <button type="button" onClick={() => setShowEqForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        )}
        {filteredEquipment.length === 0 ? (
          <p className="text-[18px] text-[#4C5950]">{t.frNoEquipment}</p>
        ) : (
          <ul className="space-y-3">
            {filteredEquipment.map((eq: FarmEquipmentItem) => {
              const due = isEquipmentServiceDueSoon(eq);
              return (
                <li key={eq.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3 text-[18px]">
                  <div className="space-y-1">
                    <p className="font-display text-[20px] font-black text-[#17201A]">{eq.name}</p>
                    <p className="text-base text-[#4C5950] tabular-nums">{condLabel(eq.condition)} · {eq.dateBought}{eq.nextServiceDate ? ` · ${t.frNextServiceLabel}: ${eq.nextServiceDate}` : ''}</p>
                    {due && <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FEF3E2] border border-[#F5D0A9] px-3 py-1 text-base font-bold text-[#92400E]"><AlertTriangle className="h-4 w-4" aria-hidden="true" />{t.frServiceDueWarn}</span>}
                    {eq.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: eq.addedByName })} · {eq.dateBought}</p>}
                  </div>
                  <div className="flex gap-2">
                    {canEditRecord('equipment', eq.addedById, teamSession) && (
                      <button type="button" onClick={() => { setEditEqId(eq.id); setEqName(eq.name); setEqBought(eq.dateBought); setEqCond(eq.condition); setEqService(eq.nextServiceDate || ''); setShowEqForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                    )}
                    {canDeleteRecord('equipment', eq.addedById, teamSession) && (
                      <button type="button" onClick={() => setPendingDelete({ kind: 'equipment', id: eq.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      )}

      {/* 7. EVENTS */}
      {canViewEvents && (
      <section id="fr-sec-events" className="rounded-3xl bg-white border border-[#E2E7DF] p-5 sm:p-6 space-y-5">
        <SectionCardHeader
          icon={CloudRain}
          title={t.frSecEvents}
          actionLabel={canAddEvents ? t.frAddEventBtn : undefined}
          actionDisabled={!usage.canAdd}
          onAction={() => { setEditEventId(null); setEvType('rainfall'); setEvDate(todayIso()); setEvPlots(''); setEvPhoto(''); setEvNotes(''); setShowEventForm(true); }}
        />
        {showEventForm && (
          <form onSubmit={handleSaveEvent} className="rounded-2xl bg-[#F5F6F4] border border-[#D9DFD6] p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frEventTypeLabel}</span><select value={evType} onChange={(e) => setEvType(e.target.value as FarmEventType)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]">{FARM_EVENT_TYPES.map((ev) => <option key={ev} value={ev}>{eventLabel(ev)}</option>)}</select></label>
              <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frDateLabel}</span><input type="date" value={evDate} onChange={(e) => setEvDate(e.target.value)} className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
            </div>
            <label className="space-y-1 block"><span className="text-[18px] font-bold">{t.frAffectedPlotsLabel}</span><input type="text" value={evPlots} onChange={(e) => setEvPlots(e.target.value)} placeholder="SEC-A1, SEC-B2" className="w-full min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-4 text-[18px]" /></label>
            <textarea value={evNotes} onChange={(e) => setEvNotes(e.target.value)} placeholder={t.frNotesLabel} rows={2} className="w-full rounded-2xl border border-[#D9DFD6] bg-white p-4 text-[18px]" />
            <div className="flex flex-wrap items-center gap-3">
              {evPhoto && <img src={evPhoto} alt="Event" className="h-16 w-16 rounded-xl object-cover border border-[#D9DFD6]" />}
              <label className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-5 text-[18px] font-bold inline-flex items-center gap-2 cursor-pointer">
                <Camera className="h-5 w-5 text-[#4D7C0F]" aria-hidden="true" />
                <span>{t.frPhotoBtn}</span>
                <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const p = await pickPhotoThumb(e.target.files?.[0]); if (p) setEvPhoto(p); }} />
              </label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[56px] rounded-2xl bg-[#14532D] px-6 text-[18px] font-bold text-white cursor-pointer">{t.frSaveBtn}</button>
              <button type="button" onClick={() => setShowEventForm(false)} className="min-h-[56px] rounded-2xl border border-[#D9DFD6] bg-white px-6 text-[18px] font-bold cursor-pointer">{t.cancel}</button>
            </div>
          </form>
        )}
        {filteredEvents.length === 0 ? (
          <p className="text-[18px] text-[#4C5950]">{t.frNoEvents}</p>
        ) : (
          <ul className="space-y-3">
            {filteredEvents.map((ev: FarmEventEntry) => (
              <li key={ev.id} className="rounded-2xl border border-[#E2E7DF] p-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0 text-[18px]">
                  {ev.photoUrl && <img src={ev.photoUrl} alt={eventLabel(ev.type)} className="h-16 w-16 rounded-xl object-cover border border-[#D9DFD6] shrink-0" />}
                  <div>
                    <p className="font-display text-[20px] font-black text-[#17201A]">{eventLabel(ev.type)}</p>
                    <p className="text-base text-[#4C5950] tabular-nums">{ev.date}{ev.affectedPlots.length > 0 ? ` · ${ev.affectedPlots.join(', ')}` : ''}</p>
                    {ev.notes && <p>{ev.notes}</p>}
                    {ev.addedByName && <p className="text-sm font-bold text-[#4C5950]">{formatMessage(t.tmAddedByLabel, { name: ev.addedByName })} · {ev.date}</p>}
                  </div>
                </div>
                <div className="flex gap-2">
                  {canEditRecord('events', ev.addedById, teamSession) && (
                    <button type="button" onClick={() => { setEditEventId(ev.id); setEvType(ev.type); setEvDate(ev.date); setEvPlots(ev.affectedPlots.join(', ')); setEvPhoto(ev.photoUrl || ''); setEvNotes(ev.notes || ''); setShowEventForm(true); }} className="min-h-[48px] rounded-xl border border-[#D9DFD6] px-3 cursor-pointer" aria-label={t.frEditBtn}><Pencil className="h-4 w-4" aria-hidden="true" /></button>
                  )}
                  {canDeleteRecord('events', ev.addedById, teamSession) && (
                    <button type="button" onClick={() => setPendingDelete({ kind: 'event', id: ev.id })} className="min-h-[48px] rounded-xl border border-[#FECACA] px-3 text-[#991B1B] cursor-pointer" aria-label={t.deleteLabel}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={t.frDeleteEntryTitle}
        body={t.frDeleteEntryBody}
        confirmLabel={t.deleteLabel}
        cancelLabel={t.cancel}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </section>
  );
}
