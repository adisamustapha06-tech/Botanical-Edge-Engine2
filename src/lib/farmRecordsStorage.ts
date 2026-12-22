import {
  EXPIRY_SOON_DAYS,
  FARM_RECORD_WARN_LOW,
  FARM_RECORD_WARN_URGENT,
  FREE_FARM_RECORD_LIMIT,
  LOW_STOCK_THRESHOLD_RATIO,
  SERVICE_DUE_SOON_DAYS,
  type EquipmentCondition,
  type FarmEventType,
  type InputCategory,
  type LandType,
  type MoneyCategory,
  type MoneyKind,
} from './farmRecordsConfig';
import type { CropRecord } from './cropRecordStorage';

const DATA_PREFIX = 'bee_farm_records_data_v1_';
const USAGE_PREFIX = 'bee_farm_record_additions_v1_';

export interface FarmProfileData {
  farmName: string;
  state: string;
  lga: string;
  community: string;
  totalAreaHa: number | null;
  landType: LandType;
  soilType: string;
  waterSource: string;
  photoUrl?: string;
  updatedAt?: string;
}

export interface FarmPlot {
  id: string;
  sector: string;
  size: string;
  currentCrop: string;
  lastCrop: string;
  /** Oldest to newest seasons recorded on this plot (including current crop). */
  seasonsOfCurrentCrop?: number;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmInputItem {
  id: string;
  category: InputCategory;
  name: string;
  supplier: string;
  date: string;
  quantityBought: number;
  quantityLeft: number;
  unit: string;
  priceNaira: number;
  isEstimate?: boolean;
  expiryDate?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmMoneyEntry {
  id: string;
  kind: MoneyKind;
  date: string;
  category: MoneyCategory;
  crop: string;
  amountNaira: number;
  isEstimate?: boolean;
  season: string;
  receiptPhotoUrl?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmWorkerEntry {
  id: string;
  name: string;
  tasks: string;
  daysWorked: number;
  wagesPaidNaira: number;
  wagesOwedNaira: number;
  isEstimate?: boolean;
  date: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmEquipmentItem {
  id: string;
  name: string;
  dateBought: string;
  condition: EquipmentCondition;
  nextServiceDate?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmEventEntry {
  id: string;
  type: FarmEventType;
  date: string;
  affectedPlots: string[];
  photoUrl?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface FarmRecordsData {
  profile: FarmProfileData;
  plots: FarmPlot[];
  inputs: FarmInputItem[];
  money: FarmMoneyEntry[];
  workers: FarmWorkerEntry[];
  equipment: FarmEquipmentItem[];
  events: FarmEventEntry[];
}

export type LimitReminderLevel = 'none' | 'gentle' | 'urgent' | 'limit';

export interface FarmUsageStatus {
  used: number;
  limit: number;
  remaining: number;
  percentUsed: number;
  reminderLevel: LimitReminderLevel;
  canAdd: boolean;
}

export type FarmMutationResult<T> =
  | { ok: true; data: T; usage: FarmUsageStatus }
  | { ok: false; reason: 'limit_reached' | 'not_found' | 'storage_error'; usage: FarmUsageStatus };

const EMPTY_PROFILE: FarmProfileData = {
  farmName: '',
  state: '',
  lga: '',
  community: '',
  totalAreaHa: null,
  landType: 'owned',
  soilType: 'loam',
  waterSource: 'rain',
};

function emptyData(): FarmRecordsData {
  return {
    profile: { ...EMPTY_PROFILE },
    plots: [],
    inputs: [],
    money: [],
    workers: [],
    equipment: [],
    events: [],
  };
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function parseIsoDateUtc(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

function daysBetweenTodayAndIso(dateStr?: string, today: Date = new Date()): number | null {
  const target = parseIsoDateUtc(dateStr);
  if (!target) return null;
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target.getTime() - todayUtc) / (24 * 60 * 60 * 1000));
}

export function getSeasonFromDate(dateStr: string): string {
  const d = parseIsoDateUtc(dateStr);
  const year = d ? d.getUTCFullYear() : new Date().getFullYear();
  const month = d ? d.getUTCMonth() + 1 : new Date().getMonth() + 1;
  return month >= 4 && month <= 10 ? `${year} Wet` : `${year} Dry`;
}

// ---------- Usage counter (separate from crop records; deleting never refunds) ----------

export function getFarmRecordAdditionsUsed(userId: string): number {
  try {
    const raw = window.localStorage.getItem(`${USAGE_PREFIX}${userId}`);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function incrementAdditionsUsed(userId: string): void {
  try {
    window.localStorage.setItem(
      `${USAGE_PREFIX}${userId}`,
      String(getFarmRecordAdditionsUsed(userId) + 1),
    );
  } catch {
    // Ignore
  }
}

export function getFarmLimitReminderLevel(remaining: number): LimitReminderLevel {
  if (remaining <= 0) return 'limit';
  if (remaining <= FARM_RECORD_WARN_URGENT) return 'urgent';
  if (remaining <= FARM_RECORD_WARN_LOW) return 'gentle';
  return 'none';
}

export function getFarmUsageStatus(
  userId: string,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmUsageStatus {
  const limit = Math.max(0, Math.floor(limitOverride));
  const used = getFarmRecordAdditionsUsed(userId);
  const remaining = Math.max(0, limit - used);
  const percentUsed = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 100;
  return {
    used,
    limit,
    remaining,
    percentUsed,
    reminderLevel: getFarmLimitReminderLevel(remaining),
    canAdd: used < limit,
  };
}

// ---------- Storage load / save ----------

export function loadFarmRecords(userId: string): FarmRecordsData {
  try {
    const raw = window.localStorage.getItem(`${DATA_PREFIX}${userId}`);
    if (!raw) return emptyData();
    const parsed = JSON.parse(raw) as Partial<FarmRecordsData>;
    return {
      profile: { ...EMPTY_PROFILE, ...(parsed.profile || {}) },
      plots: Array.isArray(parsed.plots) ? parsed.plots : [],
      inputs: Array.isArray(parsed.inputs) ? parsed.inputs : [],
      money: Array.isArray(parsed.money) ? parsed.money : [],
      workers: Array.isArray(parsed.workers) ? parsed.workers : [],
      equipment: Array.isArray(parsed.equipment) ? parsed.equipment : [],
      events: Array.isArray(parsed.events) ? parsed.events : [],
    };
  } catch {
    return emptyData();
  }
}

function saveFarmRecords(userId: string, data: FarmRecordsData): boolean {
  try {
    window.localStorage.setItem(`${DATA_PREFIX}${userId}`, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

// ---------- 1. Farm Profile (editing stays free) ----------

export function saveFarmProfile(userId: string, profile: FarmProfileData): boolean {
  const data = loadFarmRecords(userId);
  data.profile = { ...profile, updatedAt: new Date().toISOString() };
  return saveFarmRecords(userId, data);
}

// ---------- 2. Plots & Rotation Suggestions ----------

export function addFarmPlot(
  userId: string,
  input: Omit<FarmPlot, 'id' | 'createdAt' | 'updatedAt'>,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmPlot> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const nowIso = new Date().toISOString();
  const plot: FarmPlot = {
    ...input,
    id: makeId('plt'),
    sector: (input.sector.trim() || 'SEC-A1').toUpperCase(),
    currentCrop: input.currentCrop.trim(),
    lastCrop: input.lastCrop.trim(),
    createdAt: nowIso,
  };
  data.plots = [plot, ...data.plots];
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: plot, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmPlot(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmPlot, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.plots.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  data.plots[idx] = {
    ...data.plots[idx],
    ...patch,
    sector: patch.sector !== undefined ? patch.sector.trim().toUpperCase() || 'SEC-A1' : data.plots[idx].sector,
    updatedAt: new Date().toISOString(),
  };
  return saveFarmRecords(userId, data);
}

export function deleteFarmPlot(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.plots.filter((p) => p.id !== id);
  if (next.length === data.plots.length) return false;
  data.plots = next;
  return saveFarmRecords(userId, data);
}

const CEREAL_CROPS = ['maize', 'rice', 'sorghum', 'millet', 'wheat'];
const LEGUME_CROPS = ['beans', 'cowpea', 'soybean', 'soybeans', 'groundnut', 'peanut'];
const NIGHTSHADE_CROPS = ['tomato', 'tomatoes', 'pepper', 'peppers', 'eggplant', 'potato'];

function getCropFamily(name: string): 'cereal' | 'legume' | 'nightshade' | 'other' {
  const norm = name.trim().toLowerCase();
  if (!norm) return 'other';
  if (CEREAL_CROPS.some((c) => norm.includes(c))) return 'cereal';
  if (LEGUME_CROPS.some((c) => norm.includes(c))) return 'legume';
  if (NIGHTSHADE_CROPS.some((c) => norm.includes(c))) return 'nightshade';
  return 'other';
}

export interface RotationSuggestion {
  crop: string;
  seasons: number;
  kind: 'consider_legume' | 'consider_rotate';
}

/**
 * Computes a gentle rotation suggestion when the same crop (or crop family) has been grown back-to-back.
 */
export function getPlotRotationSuggestion(
  plot: FarmPlot,
  cropRecords: CropRecord[] = [],
): RotationSuggestion | null {
  const cur = plot.currentCrop.trim();
  const prev = plot.lastCrop.trim();
  if (!cur) return null;

  const sectorNorm = plot.sector.trim().toUpperCase();
  const curFam = getCropFamily(cur);

  // Count matching seasons from plot history or crop records in the same sector
  const recordsOnSector = cropRecords.filter(
    (cr) => cr.sector.trim().toUpperCase() === sectorNorm && cr.crop.trim().toLowerCase() === cur.toLowerCase(),
  ).length;

  const consecutive =
    plot.seasonsOfCurrentCrop && plot.seasonsOfCurrentCrop >= 2
      ? plot.seasonsOfCurrentCrop
      : prev && (prev.toLowerCase() === cur.toLowerCase() || (curFam !== 'other' && getCropFamily(prev) === curFam))
        ? 2
        : recordsOnSector >= 2
          ? recordsOnSector
          : 0;

  if (consecutive < 2) return null;

  return {
    crop: cur,
    seasons: consecutive,
    kind: curFam === 'cereal' ? 'consider_legume' : 'consider_rotate',
  };
}

// ---------- 3. Inputs & Stock (+ auto-deduction from Crop Treatments) ----------

export function addFarmInput(
  userId: string,
  input: Omit<FarmInputItem, 'id' | 'createdAt' | 'updatedAt'>,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmInputItem> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const item: FarmInputItem = {
    ...input,
    id: makeId('inp'),
    name: input.name.trim(),
    supplier: input.supplier.trim(),
    quantityBought: Math.max(0, input.quantityBought),
    quantityLeft: Math.max(0, input.quantityLeft),
    priceNaira: Math.max(0, input.priceNaira),
    createdAt: new Date().toISOString(),
  };
  data.inputs = [item, ...data.inputs];
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: item, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmInput(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmInputItem, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.inputs.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  data.inputs[idx] = {
    ...data.inputs[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  return saveFarmRecords(userId, data);
}

export function deleteFarmInput(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.inputs.filter((i) => i.id !== id);
  if (next.length === data.inputs.length) return false;
  data.inputs = next;
  return saveFarmRecords(userId, data);
}

export function isInputLowStock(item: FarmInputItem): boolean {
  if (item.quantityBought <= 0) return item.quantityLeft <= 0;
  return (
    item.quantityLeft <= 0 ||
    item.quantityLeft <= item.quantityBought * LOW_STOCK_THRESHOLD_RATIO ||
    item.quantityLeft <= 1
  );
}

export function getInputExpiryStatus(
  item: FarmInputItem,
  today: Date = new Date(),
): 'expired' | 'soon' | 'ok' | 'none' {
  if (!item.expiryDate) return 'none';
  const diff = daysBetweenTodayAndIso(item.expiryDate, today);
  if (diff === null) return 'none';
  if (diff < 0) return 'expired';
  if (diff <= EXPIRY_SOON_DAYS) return 'soon';
  return 'ok';
}

function convertAmount(amount: number, fromUnit: string, toUnit: string): number | null {
  const f = fromUnit.trim().toLowerCase();
  const t = toUnit.trim().toLowerCase();
  if (!f || !t || f === t) return amount;
  if (f === 'g' && t === 'kg') return amount / 1000;
  if (f === 'kg' && t === 'g') return amount * 1000;
  if (f === 'ml' && t === 'l') return amount / 1000;
  if (f === 'l' && t === 'ml') return amount * 1000;
  return null;
}

/**
 * Automatically reduces stock left in Farm Records when a crop treatment is saved.
 * Matches by active ingredient or brand name (case-insensitive).
 * Never lets stock go negative.
 */
export function deductInputStockForTreatment(
  userId: string,
  activeIngredient: string,
  brand: string,
  amountStr: string,
  unit: string,
): { matchedItemName: string; deductedAmount: number; newQuantityLeft: number; unit: string } | null {
  const numMatch = /(\d+(?:\.\d+)?)/.exec(amountStr || '');
  if (!numMatch) return null;
  const rawQty = Number(numMatch[1]);
  if (!Number.isFinite(rawQty) || rawQty <= 0) return null;

  const data = loadFarmRecords(userId);
  const aiNorm = activeIngredient.trim().toLowerCase();
  const brandNorm = brand.trim().toLowerCase();

  const idx = data.inputs.findIndex((item) => {
    if (item.quantityLeft <= 0) return false;
    const itemName = item.name.trim().toLowerCase();
    if (!itemName) return false;
    return (
      (brandNorm && (itemName.includes(brandNorm) || brandNorm.includes(itemName))) ||
      (aiNorm && (itemName.includes(aiNorm) || aiNorm.includes(itemName)))
    );
  });

  if (idx === -1) return null;

  const target = data.inputs[idx];
  const converted = convertAmount(rawQty, unit, target.unit);
  if (converted === null || converted <= 0) return null;

  const nextLeft = Math.max(0, Math.round((target.quantityLeft - converted) * 1000) / 1000);
  data.inputs[idx] = {
    ...target,
    quantityLeft: nextLeft,
    updatedAt: new Date().toISOString(),
  };

  if (!saveFarmRecords(userId, data)) return null;

  return {
    matchedItemName: target.name,
    deductedAmount: converted,
    newQuantityLeft: nextLeft,
    unit: target.unit,
  };
}

// ---------- 4. Money (PIN protected in UI) ----------

export function addFarmMoneyEntry(
  userId: string,
  input: Omit<FarmMoneyEntry, 'id' | 'createdAt' | 'updatedAt' | 'season'> & { season?: string },
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmMoneyEntry> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const entry: FarmMoneyEntry = {
    ...input,
    id: makeId('mny'),
    amountNaira: Math.max(0, input.amountNaira),
    crop: input.crop.trim(),
    season: input.season?.trim() || getSeasonFromDate(input.date),
    createdAt: new Date().toISOString(),
  };
  data.money = [entry, ...data.money].sort((a, b) => b.date.localeCompare(a.date));
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: entry, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmMoneyEntry(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmMoneyEntry, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.money.findIndex((m) => m.id === id);
  if (idx === -1) return false;
  const nextDate = patch.date ?? data.money[idx].date;
  data.money[idx] = {
    ...data.money[idx],
    ...patch,
    season: patch.season ?? getSeasonFromDate(nextDate),
    updatedAt: new Date().toISOString(),
  };
  data.money.sort((a, b) => b.date.localeCompare(a.date));
  return saveFarmRecords(userId, data);
}

export function deleteFarmMoneyEntry(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.money.filter((m) => m.id !== id);
  if (next.length === data.money.length) return false;
  data.money = next;
  return saveFarmRecords(userId, data);
}

export interface SeasonMoneySummary {
  season: string;
  moneyIn: number;
  moneyOut: number;
  profitLoss: number;
  costPerHectare: number | null;
}

export function computeSeasonMoneyTotals(
  entries: FarmMoneyEntry[],
  totalAreaHa: number | null,
): SeasonMoneySummary[] {
  const map = new Map<string, { moneyIn: number; moneyOut: number }>();
  for (const e of entries) {
    const key = e.season || getSeasonFromDate(e.date);
    const cur = map.get(key) || { moneyIn: 0, moneyOut: 0 };
    if (e.kind === 'in') cur.moneyIn += e.amountNaira;
    else cur.moneyOut += e.amountNaira;
    map.set(key, cur);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([season, totals]) => ({
      season,
      moneyIn: totals.moneyIn,
      moneyOut: totals.moneyOut,
      profitLoss: totals.moneyIn - totals.moneyOut,
      costPerHectare:
        totalAreaHa && totalAreaHa > 0 ? Math.round(totals.moneyOut / totalAreaHa) : null,
    }));
}

// ---------- 5. Workers ----------

export function addFarmWorkerEntry(
  userId: string,
  input: Omit<FarmWorkerEntry, 'id' | 'createdAt' | 'updatedAt'>,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmWorkerEntry> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const entry: FarmWorkerEntry = {
    ...input,
    id: makeId('wrk'),
    name: input.name.trim(),
    tasks: input.tasks.trim(),
    daysWorked: Math.max(0, input.daysWorked),
    wagesPaidNaira: Math.max(0, input.wagesPaidNaira),
    wagesOwedNaira: Math.max(0, input.wagesOwedNaira),
    createdAt: new Date().toISOString(),
  };
  data.workers = [entry, ...data.workers].sort((a, b) => b.date.localeCompare(a.date));
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: entry, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmWorkerEntry(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmWorkerEntry, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.workers.findIndex((w) => w.id === id);
  if (idx === -1) return false;
  data.workers[idx] = {
    ...data.workers[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  return saveFarmRecords(userId, data);
}

export function deleteFarmWorkerEntry(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.workers.filter((w) => w.id !== id);
  if (next.length === data.workers.length) return false;
  data.workers = next;
  return saveFarmRecords(userId, data);
}

// ---------- 6. Equipment ----------

export function addFarmEquipment(
  userId: string,
  input: Omit<FarmEquipmentItem, 'id' | 'createdAt' | 'updatedAt'>,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmEquipmentItem> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const item: FarmEquipmentItem = {
    ...input,
    id: makeId('eqp'),
    name: input.name.trim(),
    createdAt: new Date().toISOString(),
  };
  data.equipment = [item, ...data.equipment];
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: item, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmEquipment(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmEquipmentItem, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.equipment.findIndex((e) => e.id === id);
  if (idx === -1) return false;
  data.equipment[idx] = {
    ...data.equipment[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  return saveFarmRecords(userId, data);
}

export function deleteFarmEquipment(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.equipment.filter((e) => e.id !== id);
  if (next.length === data.equipment.length) return false;
  data.equipment = next;
  return saveFarmRecords(userId, data);
}

export function isEquipmentServiceDueSoon(
  item: FarmEquipmentItem,
  today: Date = new Date(),
): boolean {
  if (!item.nextServiceDate) return false;
  const diff = daysBetweenTodayAndIso(item.nextServiceDate, today);
  return diff !== null && diff <= SERVICE_DUE_SOON_DAYS;
}

// ---------- 7. Events ----------

export function addFarmEvent(
  userId: string,
  input: Omit<FarmEventEntry, 'id' | 'createdAt' | 'updatedAt'>,
  limitOverride: number = FREE_FARM_RECORD_LIMIT,
): FarmMutationResult<FarmEventEntry> {
  const before = getFarmUsageStatus(userId, limitOverride);
  if (!before.canAdd) return { ok: false, reason: 'limit_reached', usage: before };

  const data = loadFarmRecords(userId);
  const entry: FarmEventEntry = {
    ...input,
    id: makeId('evt'),
    affectedPlots: Array.isArray(input.affectedPlots) ? input.affectedPlots : [],
    createdAt: new Date().toISOString(),
  };
  data.events = [entry, ...data.events].sort((a, b) => b.date.localeCompare(a.date));
  if (!saveFarmRecords(userId, data)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }
  incrementAdditionsUsed(userId);
  return { ok: true, data: entry, usage: getFarmUsageStatus(userId, limitOverride) };
}

export function updateFarmEvent(
  userId: string,
  id: string,
  patch: Partial<Omit<FarmEventEntry, 'id' | 'createdAt'>>,
): boolean {
  const data = loadFarmRecords(userId);
  const idx = data.events.findIndex((e) => e.id === id);
  if (idx === -1) return false;
  data.events[idx] = {
    ...data.events[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  data.events.sort((a, b) => b.date.localeCompare(a.date));
  return saveFarmRecords(userId, data);
}

export function deleteFarmEvent(userId: string, id: string): boolean {
  const data = loadFarmRecords(userId);
  const next = data.events.filter((e) => e.id !== id);
  if (next.length === data.events.length) return false;
  data.events = next;
  return saveFarmRecords(userId, data);
}

// ---------- Top Summary Stats ----------

export interface FarmSummaryStats {
  activeCropsCount: number;
  moneyInThisMonth: number;
  moneyOutThisMonth: number;
  lowStockCount: number;
  tasksDueCount: number;
}

export function computeFarmSummaryStats(
  data: FarmRecordsData,
  cropRecords: CropRecord[],
  today: Date = new Date(),
): FarmSummaryStats {
  const monthPrefix = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

  const activeCropsCount = cropRecords.filter((c) => c.status === 'active').length;

  let moneyInThisMonth = 0;
  let moneyOutThisMonth = 0;
  for (const m of data.money) {
    if (m.date && m.date.startsWith(monthPrefix)) {
      if (m.kind === 'in') moneyInThisMonth += m.amountNaira;
      else moneyOutThisMonth += m.amountNaira;
    }
  }

  const lowStockCount = data.inputs.filter((item) => {
    const exp = getInputExpiryStatus(item, today);
    return isInputLowStock(item) || exp === 'soon' || exp === 'expired';
  }).length;

  const serviceDue = data.equipment.filter((eq) => isEquipmentServiceDueSoon(eq, today)).length;
  const wagesOwed = data.workers.filter((w) => w.wagesOwedNaira > 0).length;

  return {
    activeCropsCount,
    moneyInThisMonth,
    moneyOutThisMonth,
    lowStockCount,
    tasksDueCount: serviceDue + wagesOwed,
  };
}

// ---------- CSV export (free, formula-injection safe) ----------

function neutralizeFormula(val: unknown): string {
  const str = String(val ?? '');
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

function csvCell(val: unknown): string {
  return `"${neutralizeFormula(val).replace(/"/g, '""')}"`;
}

export function buildFarmRecordsCsv(data: FarmRecordsData): string {
  const headers = ['Section', 'Date', 'Title / Name', 'Category / Status', 'Amount / Qty', 'Details', 'Estimate'];
  const rows: unknown[][] = [];

  if (data.profile.farmName || data.profile.state) {
    rows.push([
      'Farm Profile',
      data.profile.updatedAt?.slice(0, 10) || '',
      data.profile.farmName,
      data.profile.landType,
      data.profile.totalAreaHa !== null ? `${data.profile.totalAreaHa} ha` : '',
      `${data.profile.state}, ${data.profile.lga}, ${data.profile.community}`.replace(/^,\s*|,\s*$/g, ''),
      '',
    ]);
  }

  for (const p of data.plots) {
    rows.push(['Plot', '', p.sector, p.currentCrop, p.size, `Last crop: ${p.lastCrop}`, '']);
  }
  for (const i of data.inputs) {
    rows.push([
      'Input',
      i.date,
      i.name,
      i.category,
      `${i.quantityLeft}/${i.quantityBought} ${i.unit} (₦${i.priceNaira})`,
      `${i.supplier}${i.expiryDate ? ` · Exp: ${i.expiryDate}` : ''}`,
      i.isEstimate ? 'Estimate' : '',
    ]);
  }
  for (const m of data.money) {
    rows.push([
      'Money',
      m.date,
      m.kind === 'in' ? 'Income' : 'Expense',
      m.category,
      `₦${m.amountNaira}`,
      `${m.crop}${m.notes ? ` · ${m.notes}` : ''} (${m.season})`,
      m.isEstimate ? 'Estimate' : '',
    ]);
  }
  for (const w of data.workers) {
    rows.push([
      'Worker',
      w.date,
      w.name,
      `${w.daysWorked} days`,
      `Paid ₦${w.wagesPaidNaira} / Owed ₦${w.wagesOwedNaira}`,
      w.tasks,
      w.isEstimate ? 'Estimate' : '',
    ]);
  }
  for (const eq of data.equipment) {
    rows.push([
      'Equipment',
      eq.dateBought,
      eq.name,
      eq.condition,
      '',
      eq.nextServiceDate ? `Next service: ${eq.nextServiceDate}` : '',
      '',
    ]);
  }
  for (const ev of data.events) {
    rows.push([
      'Event',
      ev.date,
      ev.type,
      ev.affectedPlots.join(', '),
      '',
      ev.notes || '',
      '',
    ]);
  }

  return [headers, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
}
