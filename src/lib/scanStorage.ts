import {
  MAX_COMPRESSED_BYTES,
  MAX_LONGEST_SIDE,
  MAX_THUMBNAIL_BYTES,
  type ConfidenceLevel,
  type CropOption,
  type ProblemType,
  type ScanAnalysisResult,
  type ScanRemedy,
} from './scanConfig';
import type { SavedScanPreview } from './homePreferences';

const SCANS_PREFIX = 'bee_scans_v1_';
const SETTINGS_PREFIX = 'bee_scan_settings_v1_';
const RESCAN_TARGET_PREFIX = 'bee_rescan_target_v1_';
const FEEDBACK_PREFIX = 'bee_scan_feedback_v1_';
const MIX_CALCS_PREFIX = 'bee_mix_calcs_v1_';
const IDB_NAME = 'bee_scan_photos_db';
const IDB_STORE = 'photos';

export interface TreatedInfo {
  date: string;
  product?: string;
  amount?: string;
  notes: string;
}

export interface RescanInfo {
  reminderDate: string;
  notes?: string;
}

export type RecoveryOutcome = 'recovered' | 'improving' | 'not_improving';

export type ScanStatusCategory =
  | 'healthy'
  | 'problem'
  | 'treated'
  | 'improving'
  | 'not_improving'
  | 'recovered'
  | 'unclear';

export interface ScanFeedback {
  helpful: boolean;
  reason?: 'wrong_crop' | 'wrong_problem' | 'unsafe_advice' | 'other';
  details?: string;
  badTranslation?: boolean;
  language?: string;
  createdAt: string;
}

export interface SavedMixEntry {
  id: string;
  scanId?: string;
  productName: string;
  category: 'fertilizer' | 'spray';
  summaryText: string;
  totalDisplay: string;
  costDisplay?: string;
  safeHarvestDate?: string;
  createdAt: string;
}

export interface StoredScanRecord extends SavedScanPreview {
  sector: string;
  cropSelected: string;
  growthStage?: string;
  problemType: ProblemType;
  confidence: ConfidenceLevel;
  confidenceReason: string;
  otherPossibleCauses?: string[];
  visibleSymptoms: string[];
  likelyCause: string;
  whatToDo: string[];
  generalAdvice?: string;
  remedies?: ScanRemedy[];
  warning: string;
  hasMissingDetails?: boolean;
  isDemo: boolean;
  createdAt: string;
  treated?: TreatedInfo;
  rescan?: RescanInfo;
  linkedFromScanId?: string;
  recoveryOutcome?: RecoveryOutcome;
  recoveryUpdatedAt?: string;
  feedback?: ScanFeedback;
  mixCalculations?: Array<{
    id: string;
    productName: string;
    category: 'fertilizer' | 'spray';
    summaryText: string;
    totalDisplay: string;
    costDisplay?: string;
    safeHarvestDate?: string;
    createdAt: string;
  }>;
}

export interface ScanSettings {
  crop: CropOption;
  sector: string;
}

export interface CompressedPhoto {
  dataUrl: string;
  base64: string;
  mimeType: 'image/jpeg';
  bytes: number;
}

export interface SectorSummaryGroup {
  sector: string;
  totalScans: number;
  activeProblems: number;
  treated: number;
  recovered: number;
  healthy: number;
  scans: StoredScanRecord[];
}

export interface BioLogStats {
  totalScans: number;
  activeProblems: number;
  treatedTotal: number;
  recoveredCount: number;
  recoveryRatePercent: number;
  sectorGroups: SectorSummaryGroup[];
}

export function getLastScanSettings(userId: string): ScanSettings {
  try {
    const raw = window.localStorage.getItem(`${SETTINGS_PREFIX}${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ScanSettings>;
      return {
        crop: (parsed.crop as CropOption) || 'auto',
        sector: typeof parsed.sector === 'string' && parsed.sector.trim() ? parsed.sector : 'SEC-A1',
      };
    }
  } catch {
    // Ignore
  }
  return { crop: 'auto', sector: 'SEC-A1' };
}

export function saveLastScanSettings(userId: string, settings: ScanSettings): void {
  try {
    window.localStorage.setItem(`${SETTINGS_PREFIX}${userId}`, JSON.stringify(settings));
  } catch {
    // Ignore
  }
}

export function getRescanTargetScanId(userId: string): string | null {
  try {
    return window.localStorage.getItem(`${RESCAN_TARGET_PREFIX}${userId}`);
  } catch {
    return null;
  }
}

export function setRescanTargetScanId(userId: string, scanId: string | null): void {
  try {
    const key = `${RESCAN_TARGET_PREFIX}${userId}`;
    if (scanId) window.localStorage.setItem(key, scanId);
    else window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function estimateBase64Bytes(dataUrl: string): number {
  const b64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
  return Math.ceil((b64.length * 3) / 4);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image'));
    img.src = src;
  });
}

function canvasToJpegDataUrl(
  img: HTMLImageElement,
  maxSide: number,
  maxBytes: number,
): string {
  const canvas = document.createElement('canvas');
  let width = img.naturalWidth || img.width;
  let height = img.naturalHeight || img.height;

  const longest = Math.max(width, height);
  if (longest > maxSide) {
    const ratio = maxSide / longest;
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.86;
  let dataUrl = canvas.toDataURL('image/jpeg', quality);
  while (estimateBase64Bytes(dataUrl) > maxBytes && quality > 0.35) {
    quality -= 0.1;
    dataUrl = canvas.toDataURL('image/jpeg', quality);
  }

  if (estimateBase64Bytes(dataUrl) > maxBytes) {
    const shrink = 0.75;
    canvas.width = Math.max(1, Math.round(width * shrink));
    canvas.height = Math.max(1, Math.round(height * shrink));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    dataUrl = canvas.toDataURL('image/jpeg', 0.65);
  }

  return dataUrl;
}

export async function compressPhoto(source: File | Blob | string): Promise<CompressedPhoto> {
  let srcUrl = '';
  let revoke = false;

  if (typeof source === 'string') {
    srcUrl = source;
  } else {
    srcUrl = URL.createObjectURL(source);
    revoke = true;
  }

  try {
    const img = await loadImage(srcUrl);
    const dataUrl = canvasToJpegDataUrl(img, MAX_LONGEST_SIDE, MAX_COMPRESSED_BYTES);
    const bytes = estimateBase64Bytes(dataUrl);
    const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
    return { dataUrl, base64, mimeType: 'image/jpeg', bytes };
  } finally {
    if (revoke) URL.revokeObjectURL(srcUrl);
  }
}

export async function createThumbnail(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  return canvasToJpegDataUrl(img, 420, MAX_THUMBNAIL_BYTES);
}

// ---------- IndexedDB photo storage ----------

function openPhotosDb(): Promise<IDBDatabase> {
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

export async function saveScanPhotoToDb(scanId: string, dataUrl: string): Promise<void> {
  try {
    const db = await openPhotosDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(dataUrl, scanId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Gracefully ignore if IndexedDB is blocked
  }
}

export async function getScanPhotoFromDb(scanId: string): Promise<string | null> {
  try {
    const db = await openPhotosDb();
    const res = await new Promise<string | null>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(scanId);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    });
    db.close();
    return res;
  } catch {
    return null;
  }
}

export async function deleteScanPhotoFromDb(scanId: string): Promise<void> {
  try {
    const db = await openPhotosDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(scanId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // Ignore
  }
}

// ---------- History CRUD & Stats ----------

export function listStoredScans(userId: string): StoredScanRecord[] {
  try {
    const raw = window.localStorage.getItem(`${SCANS_PREFIX}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as StoredScanRecord[]).sort((a, b) =>
      String(b.createdAt || '').localeCompare(String(a.createdAt || '')),
    );
  } catch {
    return [];
  }
}

export function getStoredScanById(userId: string, scanId: string): StoredScanRecord | null {
  return listStoredScans(userId).find((item) => item.id === scanId) ?? null;
}

export function getScanDisplayStatus(record: StoredScanRecord): ScanStatusCategory {
  if (record.recoveryOutcome === 'recovered') return 'recovered';
  if (record.recoveryOutcome === 'improving') return 'improving';
  if (record.recoveryOutcome === 'not_improving') return 'not_improving';
  if (record.treated) return 'treated';
  if (record.problemType === 'healthy') return 'healthy';
  if (record.problemType === 'unclear') return 'unclear';
  return 'problem';
}

export function computeBioLogStats(records: StoredScanRecord[]): BioLogStats {
  let activeProblems = 0;
  let treatedTotal = 0;
  let recoveredCount = 0;
  const sectorMap = new Map<string, SectorSummaryGroup>();

  for (const rec of records) {
    const status = getScanDisplayStatus(rec);
    const isTreatedProblem =
      Boolean(rec.treated) ||
      rec.recoveryOutcome === 'recovered' ||
      rec.recoveryOutcome === 'improving' ||
      rec.recoveryOutcome === 'not_improving';

    if (isTreatedProblem) treatedTotal += 1;
    if (status === 'recovered') recoveredCount += 1;
    if (status === 'problem' || status === 'not_improving') {
      activeProblems += 1;
    }

    const sectorKey = (rec.sector || 'SEC-A1').trim().toUpperCase();
    let group = sectorMap.get(sectorKey);
    if (!group) {
      group = {
        sector: sectorKey,
        totalScans: 0,
        activeProblems: 0,
        treated: 0,
        recovered: 0,
        healthy: 0,
        scans: [],
      };
      sectorMap.set(sectorKey, group);
    }
    group.totalScans += 1;
    if (status === 'problem' || status === 'not_improving') group.activeProblems += 1;
    if (status === 'treated' || status === 'improving') group.treated += 1;
    if (status === 'recovered') group.recovered += 1;
    if (status === 'healthy') group.healthy += 1;
    group.scans.push(rec);
  }

  const recoveryRatePercent =
    treatedTotal > 0 ? Math.round((recoveredCount / treatedTotal) * 100) : 0;

  const sectorGroups = Array.from(sectorMap.values()).sort((a, b) =>
    a.sector.localeCompare(b.sector),
  );

  return {
    totalScans: records.length,
    activeProblems,
    treatedTotal,
    recoveredCount,
    recoveryRatePercent,
    sectorGroups,
  };
}

export function storedScanToResult(record: StoredScanRecord): ScanAnalysisResult {
  return {
    crop_identified: record.crop || record.cropSelected || 'Crop',
    growth_stage: record.growthStage || '',
    problem_name: record.problem || record.problemType,
    problem_type: record.problemType || 'unclear',
    confidence: record.confidence || 'low',
    confidence_reason: record.confidenceReason || '',
    other_possible_causes: Array.isArray(record.otherPossibleCauses)
      ? record.otherPossibleCauses
      : [],
    visible_symptoms: Array.isArray(record.visibleSymptoms) ? record.visibleSymptoms : [],
    likely_cause: record.likelyCause || '',
    what_to_do: Array.isArray(record.whatToDo) ? record.whatToDo : [],
    general_advice: record.generalAdvice || '',
    remedies: Array.isArray(record.remedies) ? record.remedies : [],
    warning: record.warning || '',
    hasMissingDetails: record.hasMissingDetails,
  };
}

export function updateStoredScan(
  userId: string,
  scanId: string,
  patch: Partial<
    Pick<
      StoredScanRecord,
      'treated' | 'rescan' | 'feedback' | 'recoveryOutcome' | 'recoveryUpdatedAt'
    >
  >,
): StoredScanRecord | null {
  try {
    const key = `${SCANS_PREFIX}${userId}`;
    const list = listStoredScans(userId);
    const idx = list.findIndex((r) => r.id === scanId);
    if (idx === -1) return null;
    const updated: StoredScanRecord = { ...list[idx], ...patch };
    list[idx] = updated;
    window.localStorage.setItem(key, JSON.stringify(list));
    return updated;
  } catch {
    return null;
  }
}

export function recordRecoveryOutcome(
  userId: string,
  scanId: string,
  outcome: RecoveryOutcome,
  linkedParentScanId?: string,
): StoredScanRecord | null {
  const nowIso = new Date().toISOString();
  const updated = updateStoredScan(userId, scanId, {
    recoveryOutcome: outcome,
    recoveryUpdatedAt: nowIso,
  });
  if (linkedParentScanId) {
    updateStoredScan(userId, linkedParentScanId, {
      recoveryOutcome: outcome,
      recoveryUpdatedAt: nowIso,
    });
  }
  return updated;
}

export async function deleteStoredScan(userId: string, scanId: string): Promise<boolean> {
  try {
    const key = `${SCANS_PREFIX}${userId}`;
    const list = listStoredScans(userId);
    const next = list.filter((r) => r.id !== scanId);
    if (next.length === list.length) return false;
    window.localStorage.setItem(key, JSON.stringify(next));
    await deleteScanPhotoFromDb(scanId);
    return true;
  } catch {
    return false;
  }
}

export function saveScanFeedback(
  userId: string,
  scanId: string | undefined,
  feedback: ScanFeedback,
): void {
  try {
    const key = `${FEEDBACK_PREFIX}${userId}`;
    const raw = window.localStorage.getItem(key);
    const list = raw ? (JSON.parse(raw) as unknown[]) : [];
    const entry = { scanId: scanId || 'demo', ...feedback };
    const next = [entry, ...(Array.isArray(list) ? list : [])];
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }

  if (scanId) {
    updateStoredScan(userId, scanId, { feedback });
  }
}

/**
 * Save a real scan result with NO artificial limit on history.
 * Full photos live in IndexedDB; lightweight metadata + thumbnail live in localStorage.
 */
export async function saveRealScanResult(
  userId: string,
  meta: {
    cropSelected: string;
    sector: string;
    result: ScanAnalysisResult;
    fullPhotoDataUrl: string;
    linkedFromScanId?: string;
  },
): Promise<StoredScanRecord> {
  const id = `scan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  let thumbnail = '';
  try {
    thumbnail = await createThumbnail(meta.fullPhotoDataUrl);
  } catch {
    thumbnail = '';
  }

  await saveScanPhotoToDb(id, meta.fullPhotoDataUrl);

  const now = new Date();
  const record: StoredScanRecord = {
    id,
    crop: meta.result.crop_identified || meta.cropSelected || 'Crop',
    problem: meta.result.problem_name || meta.result.problem_type,
    date: now.toLocaleDateString('en-NG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    photoUrl: thumbnail || undefined,
    sector: meta.sector,
    cropSelected: meta.cropSelected,
    growthStage: meta.result.growth_stage || '',
    problemType: meta.result.problem_type,
    confidence: meta.result.confidence,
    confidenceReason: meta.result.confidence_reason,
    otherPossibleCauses: meta.result.other_possible_causes || [],
    visibleSymptoms: meta.result.visible_symptoms || [],
    likelyCause: meta.result.likely_cause || '',
    whatToDo: meta.result.what_to_do || [],
    generalAdvice: meta.result.general_advice || '',
    remedies: meta.result.remedies || [],
    warning: meta.result.warning || '',
    hasMissingDetails: meta.result.hasMissingDetails,
    isDemo: false,
    createdAt: now.toISOString(),
    linkedFromScanId: meta.linkedFromScanId,
  };

  try {
    const key = `${SCANS_PREFIX}${userId}`;
    const list = listStoredScans(userId);
    const next = [record, ...list];
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // If localStorage hits quota, store without inline thumbnail (full photo remains in IndexedDB)
    try {
      const key = `${SCANS_PREFIX}${userId}`;
      const list = listStoredScans(userId);
      const lightRecord = { ...record, photoUrl: undefined };
      const next = [lightRecord, ...list];
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Ignore
    }
  }

  return record;
}

/**
 * Save a Mix and Quantity calculation locally, attaching it to the scan record when scanId is provided.
 */
export function saveMixCalculation(
  userId: string,
  entry: Omit<SavedMixEntry, 'id' | 'createdAt'>,
): SavedMixEntry {
  const saved: SavedMixEntry = {
    ...entry,
    id: `mix_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };

  try {
    const key = `${MIX_CALCS_PREFIX}${userId}`;
    const raw = window.localStorage.getItem(key);
    const list = raw ? (JSON.parse(raw) as SavedMixEntry[]) : [];
    const next = [saved, ...(Array.isArray(list) ? list : [])];
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }

  if (entry.scanId) {
    try {
      const key = `${SCANS_PREFIX}${userId}`;
      const list = listStoredScans(userId);
      const idx = list.findIndex((r) => r.id === entry.scanId);
      if (idx !== -1) {
        const existing = Array.isArray(list[idx].mixCalculations)
          ? list[idx].mixCalculations!
          : [];
        list[idx] = {
          ...list[idx],
          mixCalculations: [
            {
              id: saved.id,
              productName: saved.productName,
              category: saved.category,
              summaryText: saved.summaryText,
              totalDisplay: saved.totalDisplay,
              costDisplay: saved.costDisplay,
              safeHarvestDate: saved.safeHarvestDate,
              createdAt: saved.createdAt,
            },
            ...existing,
          ],
        };
        window.localStorage.setItem(key, JSON.stringify(list));
      }
    } catch {
      // Ignore storage errors
    }
  }

  return saved;
}

/**
 * Neutralize spreadsheet formula prefixes (=, +, -, @, tab, CR) and quote per RFC-4180.
 */
function csvCell(val: unknown): string {
  let str = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function buildHistoryCsv(records: StoredScanRecord[]): string {
  const headers = [
    'Date',
    'Sector',
    'Crop',
    'Growth Stage',
    'Problem',
    'Type',
    'Status',
    'Confidence',
    'Treated Date',
    'Treated Product',
    'Treated Amount',
    'Treated Notes',
    'Rescan Reminder',
    'Recovery Outcome',
    'Linked From Scan ID',
  ];

  const rows = records.map((rec) => [
    rec.date,
    rec.sector || 'SEC-A1',
    rec.crop,
    rec.growthStage || '',
    rec.problem,
    rec.problemType,
    getScanDisplayStatus(rec),
    rec.confidence,
    rec.treated?.date || '',
    rec.treated?.product || '',
    rec.treated?.amount || '',
    rec.treated?.notes || '',
    rec.rescan?.reminderDate || '',
    rec.recoveryOutcome || '',
    rec.linkedFromScanId || '',
  ]);

  return [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
}
