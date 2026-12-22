import {
  CROP_RECORD_WARN_LOW,
  CROP_RECORD_WARN_URGENT,
  FREE_CROP_RECORD_LIMIT,
  type ActivityType,
  type CropStage,
  type QualityGrade,
  type SoilType,
  type TreatmentMethod,
  type TreatmentResult,
  type WaterSource,
} from './cropRecordConfig';
import type { StoredScanRecord } from './scanStorage';

const RECORDS_PREFIX = 'bee_crop_records_v1_';
const USAGE_PREFIX = 'bee_crop_record_additions_v1_';
const IDB_NAME = 'bee_crop_photos_db';
const IDB_STORE = 'photos';

export interface CropActivity {
  id: string;
  type: ActivityType;
  date: string;
  notes: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CropCheckIn {
  id: string;
  date: string;
  note: string;
  photoUrl?: string;
  hasFullPhoto?: boolean;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CropTreatment {
  id: string;
  activeIngredient: string;
  brand: string;
  amount: string;
  unit: string;
  method: TreatmentMethod;
  areaTreated: string;
  date: string;
  costNaira?: number;
  result?: TreatmentResult;
  /** Days from the product label. Undefined/null means unknown (never guessed). */
  waitingDays?: number | null;
  /** Computed from date + waitingDays only when waitingDays is explicitly entered. */
  safeHarvestDate?: string | null;
  fromScanId?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CropHarvest {
  id: string;
  date: string;
  quantity: string;
  unit: string;
  qualityGrade: QualityGrade;
  losses: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CropRecord {
  id: string;
  crop: string;
  variety?: string;
  farmName: string;
  sector: string;
  plantingDate: string;
  areaOrPlants: string;
  seedSource: string;
  soilType: SoilType;
  waterSource: WaterSource;
  stage: CropStage;
  status: 'active' | 'past';
  coverPhotoUrl?: string;
  linkedScanIds: string[];
  activities: CropActivity[];
  checkIns: CropCheckIn[];
  treatments: CropTreatment[];
  harvests: CropHarvest[];
  addedById?: string;
  addedByName?: string;
  createdAt: string;
  updatedAt: string;
  closedAt?: string;
}

export type NewCropRecordInput = {
  crop: string;
  variety?: string;
  farmName: string;
  sector: string;
  plantingDate: string;
  areaOrPlants: string;
  seedSource: string;
  soilType: SoilType;
  waterSource: WaterSource;
  stage?: CropStage;
  coverPhotoUrl?: string;
  linkedScanIds?: string[];
  addedById?: string;
  addedByName?: string;
};

export type LimitReminderLevel = 'none' | 'gentle' | 'urgent' | 'limit';

export interface CropUsageStatus {
  used: number;
  limit: number;
  remaining: number;
  percentUsed: number;
  reminderLevel: LimitReminderLevel;
  canAdd: boolean;
}

export type CropMutationResult<T> =
  | { ok: true; data: T; usage: CropUsageStatus }
  | { ok: false; reason: 'limit_reached' | 'not_found' | 'storage_error'; usage: CropUsageStatus };

// ---------- IndexedDB photos for check-ins / crop cover ----------

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB error'));
  });
}

export async function saveCropPhotoToDb(photoKey: string, dataUrl: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(dataUrl, photoKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Gracefully skip if IndexedDB is blocked
  }
}

export async function getCropPhotoFromDb(photoKey: string): Promise<string | null> {
  try {
    const db = await openDb();
    const res = await new Promise<string | null>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(photoKey);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    });
    db.close();
    return res;
  } catch {
    return null;
  }
}

export async function deleteCropPhotoFromDb(photoKey: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(photoKey);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // Ignore
  }
}

// ---------- Usage counter (additions only; deleting never refunds) ----------

export function getCropRecordAdditionsUsed(userId: string): number {
  try {
    const raw = window.localStorage.getItem(`${USAGE_PREFIX}${userId}`);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function setCropRecordAdditionsUsed(userId: string, count: number): void {
  try {
    window.localStorage.setItem(`${USAGE_PREFIX}${userId}`, String(Math.max(0, Math.floor(count))));
  } catch {
    // Ignore
  }
}

export function getCropLimitReminderLevel(remaining: number): LimitReminderLevel {
  if (remaining <= 0) return 'limit';
  if (remaining <= CROP_RECORD_WARN_URGENT) return 'urgent';
  if (remaining <= CROP_RECORD_WARN_LOW) return 'gentle';
  return 'none';
}

export function getCropUsageStatus(
  userId: string,
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropUsageStatus {
  const limit = Math.max(0, Math.floor(limitOverride));
  const used = getCropRecordAdditionsUsed(userId);
  const remaining = Math.max(0, limit - used);
  const percentUsed = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 100;
  return {
    used,
    limit,
    remaining,
    percentUsed,
    reminderLevel: getCropLimitReminderLevel(remaining),
    canAdd: used < limit,
  };
}

function incrementAdditionsUsed(userId: string): void {
  setCropRecordAdditionsUsed(userId, getCropRecordAdditionsUsed(userId) + 1);
}

// ---------- Date & waiting period helpers ----------

function parseIsoDate(dateStr: string): Date | null {
  if (!dateStr) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr.trim());
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    const d = new Date(Date.UTC(year, month - 1, day));
    if (Number.isNaN(d.getTime())) return null;
    return d;
  }
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function getDaysSincePlanting(
  plantingDate: string,
  referenceDate: Date | string = new Date(),
): number {
  const start = parseIsoDate(plantingDate);
  if (!start) return 0;
  let refUtc: number;
  if (typeof referenceDate === 'string') {
    const parsedRef = parseIsoDate(referenceDate);
    if (!parsedRef) return 0;
    refUtc = parsedRef.getTime();
  } else {
    refUtc = Date.UTC(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate(),
    );
  }
  const diffDays = Math.floor((refUtc - start.getTime()) / (24 * 60 * 60 * 1000));
  return Math.max(0, diffDays);
}

/**
 * Computes the earliest safe harvest date from an explicit label waiting period.
 * Returns null if waitingDays is unknown, empty, or invalid — never guesses.
 */
export function computeSafeHarvestDate(
  treatmentDate: string,
  waitingDays?: number | null,
): string | null {
  if (waitingDays === undefined || waitingDays === null) return null;
  if (!Number.isFinite(waitingDays) || waitingDays < 0) return null;
  const start = parseIsoDate(treatmentDate);
  if (!start) return null;
  const safeMs = start.getTime() + Math.ceil(waitingDays) * 24 * 60 * 60 * 1000;
  const safeDate = new Date(safeMs);
  const y = safeDate.getUTCFullYear();
  const m = String(safeDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(safeDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatReadableDate(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  if (!d) return dateStr;
  return d.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export interface HarvestRestrictionInfo {
  latestSafeDate: string | null;
  hasUnknownWaitingPeriod: boolean;
  unknownTreatmentIds: string[];
  isCurrentlyRestricted: boolean;
}

export function getActiveHarvestRestriction(
  record: CropRecord,
  today: Date = new Date(),
): HarvestRestrictionInfo {
  let latestSafeDate: string | null = null;
  const unknownTreatmentIds: string[] = [];

  for (const tr of record.treatments) {
    if (tr.waitingDays === undefined || tr.waitingDays === null || !Number.isFinite(tr.waitingDays)) {
      unknownTreatmentIds.push(tr.id);
      continue;
    }
    const safe = tr.safeHarvestDate || computeSafeHarvestDate(tr.date, tr.waitingDays);
    if (safe && (!latestSafeDate || safe > latestSafeDate)) {
      latestSafeDate = safe;
    }
  }

  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const isCurrentlyRestricted = Boolean(latestSafeDate && latestSafeDate > todayIso);

  return {
    latestSafeDate,
    hasUnknownWaitingPeriod: unknownTreatmentIds.length > 0,
    unknownTreatmentIds,
    isCurrentlyRestricted,
  };
}

// ---------- Persistence ----------

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function listCropRecords(userId: string): CropRecord[] {
  try {
    const raw = window.localStorage.getItem(`${RECORDS_PREFIX}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as CropRecord[]).sort((a, b) =>
      String(b.updatedAt || b.createdAt || '').localeCompare(String(a.updatedAt || a.createdAt || '')),
    );
  } catch {
    return [];
  }
}

export function getCropRecordById(userId: string, recordId: string): CropRecord | null {
  return listCropRecords(userId).find((r) => r.id === recordId) ?? null;
}

function saveCropRecordsList(userId: string, list: CropRecord[]): boolean {
  try {
    window.localStorage.setItem(`${RECORDS_PREFIX}${userId}`, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

// ---------- CRUD: Crop Record ----------

export function createCropRecord(
  userId: string,
  input: NewCropRecordInput,
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropMutationResult<CropRecord> {
  const before = getCropUsageStatus(userId, limitOverride);
  if (!before.canAdd) {
    return { ok: false, reason: 'limit_reached', usage: before };
  }

  const nowIso = new Date().toISOString();
  const record: CropRecord = {
    id: makeId('crop'),
    crop: input.crop.trim(),
    variety: input.variety?.trim() || '',
    farmName: input.farmName.trim(),
    sector: (input.sector.trim() || 'SEC-A1').toUpperCase(),
    plantingDate: input.plantingDate,
    areaOrPlants: input.areaOrPlants.trim(),
    seedSource: input.seedSource.trim(),
    soilType: input.soilType,
    waterSource: input.waterSource,
    stage: input.stage || 'planted',
    status: 'active',
    coverPhotoUrl: input.coverPhotoUrl,
    linkedScanIds: Array.isArray(input.linkedScanIds) ? [...new Set(input.linkedScanIds)] : [],
    activities: [],
    checkIns: [],
    treatments: [],
    harvests: [],
    addedById: input.addedById,
    addedByName: input.addedByName,
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  const list = listCropRecords(userId);
  const saved = saveCropRecordsList(userId, [record, ...list]);
  if (!saved) {
    return { ok: false, reason: 'storage_error', usage: before };
  }

  incrementAdditionsUsed(userId);
  return { ok: true, data: record, usage: getCropUsageStatus(userId, limitOverride) };
}

/** Editing does NOT count toward the free limit. */
export function updateCropRecordDetails(
  userId: string,
  recordId: string,
  patch: Partial<
    Pick<
      CropRecord,
      | 'crop'
      | 'variety'
      | 'farmName'
      | 'sector'
      | 'plantingDate'
      | 'areaOrPlants'
      | 'seedSource'
      | 'soilType'
      | 'waterSource'
      | 'stage'
      | 'status'
      | 'coverPhotoUrl'
      | 'closedAt'
      | 'linkedScanIds'
    >
  >,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;

  const updated: CropRecord = {
    ...list[idx],
    ...patch,
    sector: patch.sector !== undefined ? patch.sector.trim().toUpperCase() || 'SEC-A1' : list[idx].sector,
    updatedAt: new Date().toISOString(),
  };
  list[idx] = updated;
  if (!saveCropRecordsList(userId, list)) return null;
  return updated;
}

export function closeCropRecord(userId: string, recordId: string): CropRecord | null {
  return updateCropRecordDetails(userId, recordId, {
    status: 'past',
    stage: 'harvested',
    closedAt: new Date().toISOString(),
  });
}

export function reopenCropRecord(userId: string, recordId: string): CropRecord | null {
  return updateCropRecordDetails(userId, recordId, {
    status: 'active',
    closedAt: undefined,
  });
}

/** Deleting does NOT refund the free limit count. */
export async function deleteCropRecord(userId: string, recordId: string): Promise<boolean> {
  const list = listCropRecords(userId);
  const target = list.find((r) => r.id === recordId);
  if (!target) return false;
  const next = list.filter((r) => r.id !== recordId);
  if (!saveCropRecordsList(userId, next)) return false;

  for (const ci of target.checkIns) {
    if (ci.hasFullPhoto) {
      await deleteCropPhotoFromDb(ci.id);
    }
  }
  return true;
}

// ---------- CRUD: Activities ----------

export function addCropActivity(
  userId: string,
  recordId: string,
  input: { type: ActivityType; date: string; notes: string; addedById?: string; addedByName?: string },
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropMutationResult<CropActivity> {
  const before = getCropUsageStatus(userId, limitOverride);
  if (!before.canAdd) {
    return { ok: false, reason: 'limit_reached', usage: before };
  }

  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return { ok: false, reason: 'not_found', usage: before };

  const nowIso = new Date().toISOString();
  const activity: CropActivity = {
    id: makeId('act'),
    type: input.type,
    date: input.date,
    notes: input.notes.trim(),
    addedById: input.addedById,
    addedByName: input.addedByName,
    createdAt: nowIso,
  };

  list[idx] = {
    ...list[idx],
    activities: [activity, ...list[idx].activities].sort((a, b) => b.date.localeCompare(a.date)),
    updatedAt: nowIso,
  };

  if (!saveCropRecordsList(userId, list)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }

  incrementAdditionsUsed(userId);
  return { ok: true, data: activity, usage: getCropUsageStatus(userId, limitOverride) };
}

export function updateCropActivity(
  userId: string,
  recordId: string,
  activityId: string,
  patch: Partial<Pick<CropActivity, 'type' | 'date' | 'notes'>>,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const nowIso = new Date().toISOString();
  const activities = list[idx].activities
    .map((a) => (a.id === activityId ? { ...a, ...patch, updatedAt: nowIso } : a))
    .sort((a, b) => b.date.localeCompare(a.date));
  list[idx] = { ...list[idx], activities, updatedAt: nowIso };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

export function deleteCropActivity(userId: string, recordId: string, activityId: string): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const activities = list[idx].activities.filter((a) => a.id !== activityId);
  list[idx] = { ...list[idx], activities, updatedAt: new Date().toISOString() };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

// ---------- CRUD: Weekly Check-ins ----------

export function addCropCheckIn(
  userId: string,
  recordId: string,
  input: { date: string; note: string; photoUrl?: string; hasFullPhoto?: boolean; addedById?: string; addedByName?: string },
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropMutationResult<CropCheckIn> {
  const before = getCropUsageStatus(userId, limitOverride);
  if (!before.canAdd) {
    return { ok: false, reason: 'limit_reached', usage: before };
  }

  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return { ok: false, reason: 'not_found', usage: before };

  const nowIso = new Date().toISOString();
  const checkIn: CropCheckIn = {
    id: makeId('chk'),
    date: input.date,
    note: input.note.trim(),
    photoUrl: input.photoUrl,
    hasFullPhoto: Boolean(input.hasFullPhoto),
    addedById: input.addedById,
    addedByName: input.addedByName,
    createdAt: nowIso,
  };

  list[idx] = {
    ...list[idx],
    checkIns: [checkIn, ...list[idx].checkIns].sort((a, b) => b.date.localeCompare(a.date)),
    coverPhotoUrl: list[idx].coverPhotoUrl || input.photoUrl,
    updatedAt: nowIso,
  };

  if (!saveCropRecordsList(userId, list)) {
    // Fallback: drop inline photoUrl if localStorage quota exceeded
    list[idx] = {
      ...list[idx],
      checkIns: list[idx].checkIns.map((ci) => (ci.id === checkIn.id ? { ...ci, photoUrl: undefined } : ci)),
    };
    if (!saveCropRecordsList(userId, list)) {
      return { ok: false, reason: 'storage_error', usage: before };
    }
  }

  incrementAdditionsUsed(userId);
  return { ok: true, data: checkIn, usage: getCropUsageStatus(userId, limitOverride) };
}

export function updateCropCheckIn(
  userId: string,
  recordId: string,
  checkInId: string,
  patch: Partial<Pick<CropCheckIn, 'date' | 'note'>>,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const nowIso = new Date().toISOString();
  const checkIns = list[idx].checkIns
    .map((ci) => (ci.id === checkInId ? { ...ci, ...patch, updatedAt: nowIso } : ci))
    .sort((a, b) => b.date.localeCompare(a.date));
  list[idx] = { ...list[idx], checkIns, updatedAt: nowIso };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

export async function deleteCropCheckIn(
  userId: string,
  recordId: string,
  checkInId: string,
): Promise<CropRecord | null> {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const target = list[idx].checkIns.find((ci) => ci.id === checkInId);
  const checkIns = list[idx].checkIns.filter((ci) => ci.id !== checkInId);
  list[idx] = { ...list[idx], checkIns, updatedAt: new Date().toISOString() };
  if (!saveCropRecordsList(userId, list)) return null;
  if (target?.hasFullPhoto) {
    await deleteCropPhotoFromDb(checkInId);
  }
  return list[idx];
}

// ---------- CRUD: Treatments ----------

export interface TreatmentInput {
  activeIngredient: string;
  brand: string;
  amount: string;
  unit: string;
  method: TreatmentMethod;
  areaTreated: string;
  date: string;
  costNaira?: number;
  result?: TreatmentResult;
  waitingDays?: number | null;
  fromScanId?: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
}

export function addCropTreatment(
  userId: string,
  recordId: string,
  input: TreatmentInput,
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropMutationResult<CropTreatment> {
  const before = getCropUsageStatus(userId, limitOverride);
  if (!before.canAdd) {
    return { ok: false, reason: 'limit_reached', usage: before };
  }

  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return { ok: false, reason: 'not_found', usage: before };

  const nowIso = new Date().toISOString();
  const normalizedWaiting =
    input.waitingDays !== undefined &&
    input.waitingDays !== null &&
    Number.isFinite(input.waitingDays) &&
    input.waitingDays >= 0
      ? Math.ceil(input.waitingDays)
      : null;

  const treatment: CropTreatment = {
    id: makeId('trt'),
    activeIngredient: input.activeIngredient.trim(),
    brand: input.brand.trim(),
    amount: input.amount.trim(),
    unit: input.unit.trim(),
    method: input.method,
    areaTreated: input.areaTreated.trim(),
    date: input.date,
    costNaira:
      input.costNaira !== undefined && Number.isFinite(input.costNaira) && input.costNaira >= 0
        ? input.costNaira
        : undefined,
    result: input.result,
    waitingDays: normalizedWaiting,
    safeHarvestDate: computeSafeHarvestDate(input.date, normalizedWaiting),
    fromScanId: input.fromScanId,
    notes: input.notes?.trim() || '',
    addedById: input.addedById,
    addedByName: input.addedByName,
    createdAt: nowIso,
  };

  list[idx] = {
    ...list[idx],
    treatments: [treatment, ...list[idx].treatments].sort((a, b) => b.date.localeCompare(a.date)),
    updatedAt: nowIso,
  };

  if (!saveCropRecordsList(userId, list)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }

  incrementAdditionsUsed(userId);
  return { ok: true, data: treatment, usage: getCropUsageStatus(userId, limitOverride) };
}

export function updateCropTreatment(
  userId: string,
  recordId: string,
  treatmentId: string,
  patch: Partial<TreatmentInput>,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const nowIso = new Date().toISOString();

  const treatments = list[idx].treatments
    .map((tr) => {
      if (tr.id !== treatmentId) return tr;
      const nextDate = patch.date ?? tr.date;
      const nextWaiting =
        patch.waitingDays !== undefined
          ? patch.waitingDays !== null &&
            Number.isFinite(patch.waitingDays) &&
            patch.waitingDays >= 0
            ? Math.ceil(patch.waitingDays)
            : null
          : tr.waitingDays ?? null;
      return {
        ...tr,
        ...patch,
        waitingDays: nextWaiting,
        safeHarvestDate: computeSafeHarvestDate(nextDate, nextWaiting),
        updatedAt: nowIso,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  list[idx] = { ...list[idx], treatments, updatedAt: nowIso };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

export function deleteCropTreatment(
  userId: string,
  recordId: string,
  treatmentId: string,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const treatments = list[idx].treatments.filter((tr) => tr.id !== treatmentId);
  list[idx] = { ...list[idx], treatments, updatedAt: new Date().toISOString() };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

// ---------- CRUD: Harvests ----------

export interface HarvestInput {
  date: string;
  quantity: string;
  unit: string;
  qualityGrade: QualityGrade;
  losses: string;
  notes?: string;
  addedById?: string;
  addedByName?: string;
}

export function addCropHarvest(
  userId: string,
  recordId: string,
  input: HarvestInput,
  limitOverride: number = FREE_CROP_RECORD_LIMIT,
): CropMutationResult<CropHarvest> {
  const before = getCropUsageStatus(userId, limitOverride);
  if (!before.canAdd) {
    return { ok: false, reason: 'limit_reached', usage: before };
  }

  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return { ok: false, reason: 'not_found', usage: before };

  const nowIso = new Date().toISOString();
  const harvest: CropHarvest = {
    id: makeId('hrv'),
    date: input.date,
    quantity: input.quantity.trim(),
    unit: input.unit.trim(),
    qualityGrade: input.qualityGrade,
    losses: input.losses.trim(),
    notes: input.notes?.trim() || '',
    addedById: input.addedById,
    addedByName: input.addedByName,
    createdAt: nowIso,
  };

  list[idx] = {
    ...list[idx],
    harvests: [harvest, ...list[idx].harvests].sort((a, b) => b.date.localeCompare(a.date)),
    stage: list[idx].status === 'active' ? 'ready' : list[idx].stage,
    updatedAt: nowIso,
  };

  if (!saveCropRecordsList(userId, list)) {
    return { ok: false, reason: 'storage_error', usage: before };
  }

  incrementAdditionsUsed(userId);
  return { ok: true, data: harvest, usage: getCropUsageStatus(userId, limitOverride) };
}

export function updateCropHarvest(
  userId: string,
  recordId: string,
  harvestId: string,
  patch: Partial<HarvestInput>,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const nowIso = new Date().toISOString();
  const harvests = list[idx].harvests
    .map((h) => (h.id === harvestId ? { ...h, ...patch, updatedAt: nowIso } : h))
    .sort((a, b) => b.date.localeCompare(a.date));
  list[idx] = { ...list[idx], harvests, updatedAt: nowIso };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

export function deleteCropHarvest(
  userId: string,
  recordId: string,
  harvestId: string,
): CropRecord | null {
  const list = listCropRecords(userId);
  const idx = list.findIndex((r) => r.id === recordId);
  if (idx === -1) return null;
  const harvests = list[idx].harvests.filter((h) => h.id !== harvestId);
  list[idx] = { ...list[idx], harvests, updatedAt: new Date().toISOString() };
  return saveCropRecordsList(userId, list) ? list[idx] : null;
}

// ---------- Linking scans to a crop record ----------

export function getScansLinkedToCrop(
  record: CropRecord,
  allScans: StoredScanRecord[],
): StoredScanRecord[] {
  const cropNorm = record.crop.trim().toLowerCase();
  const sectorNorm = record.sector.trim().toUpperCase();
  const linkedSet = new Set(record.linkedScanIds || []);

  return allScans
    .filter((scan) => {
      if (linkedSet.has(scan.id)) return true;
      const scanSector = (scan.sector || '').trim().toUpperCase();
      const scanCrop = (scan.crop || scan.cropSelected || '').trim().toLowerCase();
      if (!cropNorm || !scanCrop) return false;
      const cropMatches =
        scanCrop === cropNorm ||
        scanCrop.includes(cropNorm) ||
        cropNorm.includes(scanCrop);
      return scanSector === sectorNorm && cropMatches;
    })
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

export function getTreatmentPrefillFromScan(scan: StoredScanRecord): Partial<TreatmentInput> {
  const firstRemedy = Array.isArray(scan.remedies) && scan.remedies.length > 0 ? scan.remedies[0] : null;
  const mapMethod = (raw?: string): TreatmentMethod => {
    switch (raw) {
      case 'spray':
        return 'spray';
      case 'broadcast':
        return 'broadcast';
      case 'side-dress':
        return 'side_dress';
      case 'ring':
        return 'ring';
      case 'foliar':
        return 'foliar';
      default:
        return 'spray';
    }
  };

  if (firstRemedy) {
    return {
      activeIngredient: firstRemedy.active_ingredient || '',
      brand: firstRemedy.example_brands?.[0] || '',
      amount: firstRemedy.typical_dose_range || '',
      unit: 'ml',
      method: mapMethod(firstRemedy.how_to_apply),
      fromScanId: scan.id,
      notes: firstRemedy.label_note || scan.problem || '',
      waitingDays: null,
    };
  }

  return {
    activeIngredient: scan.treated?.product || '',
    brand: '',
    amount: scan.treated?.amount || '',
    unit: 'ml',
    method: 'spray',
    fromScanId: scan.id,
    notes: scan.treated?.notes || scan.problem || '',
    waitingDays: null,
  };
}

// ---------- CSV export (free, unlimited, safe against formula injection) ----------

function neutralizeFormula(val: unknown): string {
  const str = String(val ?? '');
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

function csvCell(val: unknown): string {
  const str = neutralizeFormula(val);
  return `"${str.replace(/"/g, '""')}"`;
}

export function buildCropRecordsCsv(records: CropRecord[]): string {
  const headers = [
    'Crop',
    'Variety',
    'Farm',
    'Sector',
    'Planting Date',
    'Area/Plants',
    'Seed Source',
    'Soil Type',
    'Water Source',
    'Stage',
    'Status',
    'Activities Count',
    'Check-ins Count',
    'Treatments Used',
    'Total Treatment Cost (NGN)',
    'Harvests Summary',
  ];

  const rows = records.map((rec) => {
    const treatmentsSummary = rec.treatments
      .map((tr) => `${tr.date}: ${neutralizeFormula(tr.activeIngredient)}${tr.brand ? ` (${neutralizeFormula(tr.brand)})` : ''} ${tr.amount} ${tr.unit}`)
      .join(' | ');
    const totalCost = rec.treatments.reduce((sum, tr) => sum + (tr.costNaira || 0), 0);
    const harvestSummary = rec.harvests
      .map((h) => `${h.date}: ${neutralizeFormula(h.quantity)} ${h.unit} (${h.qualityGrade})`)
      .join(' | ');

    return [
      rec.crop,
      rec.variety || '',
      rec.farmName,
      rec.sector,
      rec.plantingDate,
      rec.areaOrPlants,
      rec.seedSource,
      rec.soilType,
      rec.waterSource,
      rec.stage,
      rec.status,
      rec.activities.length,
      rec.checkIns.length,
      treatmentsSummary,
      totalCost,
      harvestSummary,
    ];
  });

  return [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
}
