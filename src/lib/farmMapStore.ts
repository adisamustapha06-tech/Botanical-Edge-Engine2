/**
 * farmMapStore.ts
 *
 * On-device storage and helpers for BEE's offline SVG Farm Map (PRO preview).
 * No paid map services or map tiles are ever loaded.
 */

import {
  AREA_UNIT_TO_SQM,
  FREE_FARM_MAP_OWN_SECTOR_LIMIT,
  findCropReference,
  type AreaUnit,
} from './farmMapConfig';
import { listCropRecords, type CropRecord } from './cropRecordStorage';
import { loadFarmRecords } from './farmRecordsStorage';
import { listStoredScans, type StoredScanRecord } from './scanStorage';
import type { TeamSession } from './teamService';

const SECTORS_PREFIX = 'bee_farm_map_sectors_v1_';
const GPS_PREFIX = 'bee_farm_map_gps_v1_';
const SAMPLE_INIT_PREFIX = 'bee_farm_map_sample_init_v1_';

export type SectorShape = 'rectangle' | 'square' | 'wide' | 'tall' | 'l_shape';
export const SECTOR_SHAPES: SectorShape[] = ['rectangle', 'square', 'wide', 'tall', 'l_shape'];

export type SectorStatus =
  | 'healthy'
  | 'needs_attention'
  | 'problem_found'
  | 'harvest_soon'
  | 'resting';

export type SectorWaterSource = 'rain_fed' | 'irrigated';

export interface FarmMapSector {
  id: string;
  ownerId: string;
  name: string;
  areaValue: number;
  areaUnit: AreaUnit;
  areaSqm: number;
  shape: SectorShape;
  crop: string; // empty means resting
  plantingDate: string;
  expectedHarvestDate: string;
  soilNote: string;
  waterSource: SectorWaterSource;
  assignedWorkerIds: string[];
  sampleStatus?: SectorStatus;
  sampleLastScan?: string;
  sampleLastTreatment?: string;
  isSample?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FarmGpsCoords {
  latitude: number;
  longitude: number;
  accuracyMeters: number | null;
  savedAt: string;
}

export interface SectorEnriched extends FarmMapSector {
  status: SectorStatus;
  estimatedStageKey:
    | 'resting'
    | 'unknown'
    | 'land_prep'
    | 'seedling'
    | 'vegetative'
    | 'flowering'
    | 'harvest_ready';
  linkedScan: StoredScanRecord | null;
  linkedCropRecord: CropRecord | null;
  lastScanText: string;
  lastTreatmentText: string;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function convertToSqm(value: number, unit: AreaUnit): number {
  const safe = Number.isFinite(value) && value > 0 ? value : 100;
  return Math.round(safe * AREA_UNIT_TO_SQM[unit]);
}

export function sqmToHectares(sqm: number): number {
  return Math.round((Math.max(0, sqm) / 10000) * 100) / 100;
}

// ---------- Sectors CRUD ----------

export function listMapSectors(ownerId: string): FarmMapSector[] {
  if (!ownerId) return [];
  const raw = readJson<FarmMapSector[]>(`${SECTORS_PREFIX}${ownerId}`, []);
  return Array.isArray(raw) ? raw.filter((s) => s && typeof s.id === 'string') : [];
}

export function countOwnMapSectors(ownerId: string): number {
  return listMapSectors(ownerId).filter((s) => !s.isSample).length;
}

export function canAddOwnMapSector(ownerId: string, isPro = false): boolean {
  if (isPro) return true;
  return countOwnMapSectors(ownerId) < FREE_FARM_MAP_OWN_SECTOR_LIMIT;
}

export type AddMapSectorInput = Omit<FarmMapSector, 'id' | 'ownerId' | 'areaSqm' | 'createdAt' | 'updatedAt'>;

export function addMapSector(
  ownerId: string,
  input: AddMapSectorInput,
  isPro = false,
): { ok: true; data: FarmMapSector } | { ok: false; reason: 'limit_reached' | 'invalid_name' | 'storage_error' } {
  const cleanName = input.name.trim();
  if (!cleanName) return { ok: false, reason: 'invalid_name' };
  if (!input.isSample && !canAddOwnMapSector(ownerId, isPro)) {
    return { ok: false, reason: 'limit_reached' };
  }

  const now = new Date().toISOString();
  const sector: FarmMapSector = {
    ...input,
    id: makeId('sec'),
    ownerId,
    name: cleanName,
    areaValue: Math.max(0.01, Number(input.areaValue) || 1),
    areaSqm: convertToSqm(input.areaValue, input.areaUnit),
    crop: input.crop.trim(),
    soilNote: input.soilNote.trim(),
    assignedWorkerIds: Array.isArray(input.assignedWorkerIds) ? input.assignedWorkerIds : [],
    createdAt: now,
    updatedAt: now,
  };

  const current = listMapSectors(ownerId);
  if (!writeJson(`${SECTORS_PREFIX}${ownerId}`, [...current, sector])) {
    return { ok: false, reason: 'storage_error' };
  }
  return { ok: true, data: sector };
}

export function updateMapSector(
  ownerId: string,
  sectorId: string,
  patch: Partial<Omit<FarmMapSector, 'id' | 'ownerId' | 'createdAt'>>,
): FarmMapSector | null {
  const current = listMapSectors(ownerId);
  const idx = current.findIndex((s) => s.id === sectorId);
  if (idx === -1) return null;

  const existing = current[idx];
  const nextVal = patch.areaValue !== undefined ? Math.max(0.01, Number(patch.areaValue) || 1) : existing.areaValue;
  const nextUnit = patch.areaUnit ?? existing.areaUnit;

  const updated: FarmMapSector = {
    ...existing,
    ...patch,
    name: patch.name !== undefined ? patch.name.trim() || existing.name : existing.name,
    areaValue: nextVal,
    areaUnit: nextUnit,
    areaSqm: convertToSqm(nextVal, nextUnit),
    crop: patch.crop !== undefined ? patch.crop.trim() : existing.crop,
    soilNote: patch.soilNote !== undefined ? patch.soilNote.trim() : existing.soilNote,
    assignedWorkerIds:
      patch.assignedWorkerIds !== undefined
        ? patch.assignedWorkerIds
        : existing.assignedWorkerIds,
    updatedAt: new Date().toISOString(),
  };

  current[idx] = updated;
  if (!writeJson(`${SECTORS_PREFIX}${ownerId}`, current)) return null;
  return updated;
}

export function deleteMapSector(ownerId: string, sectorId: string): boolean {
  const current = listMapSectors(ownerId);
  const next = current.filter((s) => s.id !== sectorId);
  if (next.length === current.length) return false;
  return writeJson(`${SECTORS_PREFIX}${ownerId}`, next);
}

// ---------- Team permission filtering ----------

/**
 * Owners, Managers, and Viewers see all sectors.
 * Workers see ONLY the sectors explicitly assigned to their memberId.
 */
export function filterSectorsForTeam<T extends { assignedWorkerIds: string[] }>(
  sectors: T[],
  teamSession: TeamSession | null,
): T[] {
  if (!teamSession) return sectors;
  if (teamSession.role === 'worker') {
    return sectors.filter((s) => s.assignedWorkerIds.includes(teamSession.memberId));
  }
  return sectors;
}

// ---------- Growth stage & status enrichment ----------

function daysDiffFromToday(isoDate: string): number | null {
  if (!isoDate) return null;
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return null;
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const d = new Date(parsed);
  const targetUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  return Math.round((targetUtc - todayUtc) / 86400000);
}

export function estimateGrowthStage(
  crop: string,
  plantingDate: string,
): SectorEnriched['estimatedStageKey'] {
  if (!crop.trim()) return 'resting';
  if (!plantingDate) return 'unknown';
  const daysUntilPlanting = daysDiffFromToday(plantingDate);
  if (daysUntilPlanting === null) return 'unknown';
  const ageDays = -daysUntilPlanting;
  if (ageDays < 0) return 'land_prep';

  const ref = findCropReference(crop);
  if (!ref || !ref.typicalDurationDays) return 'unknown';
  const ratio = ageDays / ref.typicalDurationDays;
  if (ratio < 0.2) return 'seedling';
  if (ratio < 0.55) return 'vegetative';
  if (ratio < 0.85) return 'flowering';
  return 'harvest_ready';
}

export function enrichSectors(ownerId: string, sectors: FarmMapSector[]): SectorEnriched[] {
  const scans = listStoredScans(ownerId);
  const records = listCropRecords(ownerId);

  return sectors.map((sector) => {
    const secName = sector.name.trim().toLowerCase();
    const cropName = sector.crop.trim().toLowerCase();

    const linkedScan =
      scans.find((sc) => (sc.sector || '').trim().toLowerCase() === secName) ??
      (cropName
        ? scans.find((sc) => (sc.crop || '').trim().toLowerCase() === cropName) ?? null
        : null);

    const linkedCropRecord =
      records.find((r) => (r.sector || '').trim().toLowerCase() === secName) ??
      (cropName
        ? records.find((r) => r.crop.trim().toLowerCase() === cropName && r.status === 'active') ?? null
        : null);

    const estimatedStageKey = estimateGrowthStage(sector.crop, sector.plantingDate);

    // Derive status
    let status: SectorStatus = 'resting';
    if (!sector.crop.trim()) {
      status = 'resting';
    } else if (sector.isSample && sector.sampleStatus) {
      status = sector.sampleStatus;
    } else if (linkedScan && !linkedScan.treated && linkedScan.recoveryOutcome !== 'recovered') {
      if (linkedScan.problemType === 'disease') {
        status = 'problem_found';
      } else if (
        linkedScan.problemType === 'nutrient deficiency' ||
        linkedScan.problemType === 'water stress' ||
        linkedScan.problemType === 'unclear'
      ) {
        status = 'needs_attention';
      } else {
        status = 'healthy';
      }
    } else if (estimatedStageKey === 'harvest_ready') {
      status = 'harvest_soon';
    } else if (sector.expectedHarvestDate) {
      const daysToHarvest = daysDiffFromToday(sector.expectedHarvestDate);
      if (daysToHarvest !== null && daysToHarvest <= 21) {
        status = 'harvest_soon';
      } else {
        status = 'healthy';
      }
    } else {
      status = 'healthy';
    }

    const lastScanText = linkedScan
      ? `${linkedScan.date}: ${linkedScan.problem}`
      : sector.sampleLastScan || '';

    const lastTr = linkedCropRecord?.treatments?.[0];
    const lastTreatmentText = lastTr
      ? `${lastTr.date}: ${lastTr.activeIngredient}${lastTr.brand ? ` (${lastTr.brand})` : ''}`
      : sector.sampleLastTreatment || '';

    return {
      ...sector,
      status,
      estimatedStageKey,
      linkedScan,
      linkedCropRecord,
      lastScanText,
      lastTreatmentText,
    };
  });
}

// ---------- Crops aggregation & Summary ----------

export interface CropAreaSummary {
  crop: string;
  totalSqm: number;
  totalHa: number;
  sectorCount: number;
  yieldRangeText: string | null;
  yieldUnit: string;
  harvestWindowNote: string;
}

export function buildCropSummaries(sectors: SectorEnriched[]): CropAreaSummary[] {
  const map = new Map<string, { crop: string; totalSqm: number; sectorCount: number }>();
  for (const s of sectors) {
    if (!s.crop.trim()) continue;
    const key = s.crop.trim().toLowerCase();
    const cur = map.get(key) || { crop: s.crop.trim(), totalSqm: 0, sectorCount: 0 };
    cur.totalSqm += s.areaSqm;
    cur.sectorCount += 1;
    map.set(key, cur);
  }

  return Array.from(map.values())
    .sort((a, b) => b.totalSqm - a.totalSqm)
    .map((entry) => {
      const ha = sqmToHectares(entry.totalSqm);
      const ref = findCropReference(entry.crop);
      if (!ref || ref.yieldPerHaLow == null || ref.yieldPerHaHigh == null) {
        return {
          ...entry,
          totalHa: ha,
          yieldRangeText: null,
          yieldUnit: ref?.yieldUnit || '',
          harvestWindowNote: ref?.harvestWindowNote || '',
        };
      }
      const low = Math.round(ref.yieldPerHaLow * ha * 10) / 10;
      const high = Math.round(ref.yieldPerHaHigh * ha * 10) / 10;
      const unitBase = ref.yieldUnit.replace(/\s*\/\s*ha/i, '');
      return {
        ...entry,
        totalHa: ha,
        yieldRangeText: `${low} – ${high} ${unitBase}`,
        yieldUnit: unitBase,
        harvestWindowNote: ref.harvestWindowNote,
      };
    });
}

export interface FarmMapSummary {
  totalAreaSqm: number;
  totalAreaHa: number;
  sectorCount: number;
  cropCount: number;
  attentionCount: number;
  nextHarvest: { sectorName: string; crop: string; date: string } | null;
  treatmentsCount: number;
  moneySpentNaira: number;
  moneyEarnedNaira: number;
}

export function buildFarmMapSummary(ownerId: string, sectors: SectorEnriched[]): FarmMapSummary {
  const totalAreaSqm = sectors.reduce((sum, s) => sum + s.areaSqm, 0);
  const cropsSet = new Set(
    sectors.map((s) => s.crop.trim().toLowerCase()).filter(Boolean),
  );
  const attentionCount = sectors.filter(
    (s) => s.status === 'needs_attention' || s.status === 'problem_found',
  ).length;

  const upcoming = sectors
    .filter((s) => Boolean(s.crop.trim() && s.expectedHarvestDate))
    .sort((a, b) => a.expectedHarvestDate.localeCompare(b.expectedHarvestDate));
  const nextHarvest = upcoming[0]
    ? {
        sectorName: upcoming[0].name,
        crop: upcoming[0].crop,
        date: upcoming[0].expectedHarvestDate,
      }
    : null;

  const records = listCropRecords(ownerId);
  const treatmentsCount = records.reduce((sum, r) => sum + (r.treatments?.length || 0), 0);

  const farmData = loadFarmRecords(ownerId);
  const moneySpentNaira = farmData.money
    .filter((m) => m.kind === 'out')
    .reduce((sum, m) => sum + m.amountNaira, 0);
  const moneyEarnedNaira = farmData.money
    .filter((m) => m.kind === 'in')
    .reduce((sum, m) => sum + m.amountNaira, 0);

  return {
    totalAreaSqm,
    totalAreaHa: sqmToHectares(totalAreaSqm),
    sectorCount: sectors.length,
    cropCount: cropsSet.size,
    attentionCount,
    nextHarvest,
    treatmentsCount,
    moneySpentNaira,
    moneyEarnedNaira,
  };
}

// ---------- Optional GPS ----------

export function loadSavedFarmGps(ownerId: string): FarmGpsCoords | null {
  if (!ownerId) return null;
  const raw = readJson<FarmGpsCoords | null>(`${GPS_PREFIX}${ownerId}`, null);
  if (!raw || typeof raw.latitude !== 'number' || typeof raw.longitude !== 'number') return null;
  return raw;
}

export function saveFarmGps(ownerId: string, coords: FarmGpsCoords): boolean {
  return writeJson(`${GPS_PREFIX}${ownerId}`, coords);
}

// ---------- Sample Data (5 sectors, removable in one tap) ----------

export function hasSampleMapData(ownerId: string): boolean {
  return listMapSectors(ownerId).some((s) => s.isSample);
}

export function maybeSeedSampleMapData(ownerId: string): void {
  if (!ownerId) return;
  try {
    if (window.localStorage.getItem(`${SAMPLE_INIT_PREFIX}${ownerId}`)) return;
    window.localStorage.setItem(`${SAMPLE_INIT_PREFIX}${ownerId}`, '1');
  } catch {
    return;
  }
  if (listMapSectors(ownerId).length > 0) return;
  seedSampleMapData(ownerId);
}

function isoOffsetDays(days: number): string {
  return new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
}

export function seedSampleMapData(ownerId: string): void {
  const samples: AddMapSectorInput[] = [
    {
      name: 'SEC-A1',
      areaValue: 1.2,
      areaUnit: 'hectares',
      shape: 'wide',
      crop: 'Maize',
      plantingDate: isoOffsetDays(-60),
      expectedHarvestDate: isoOffsetDays(45),
      soilNote: 'Loam soil, good drainage',
      waterSource: 'rain_fed',
      assignedWorkerIds: [],
      sampleStatus: 'healthy',
      sampleLastScan: 'Healthy green leaves (sample)',
      sampleLastTreatment: 'NPK 15-15-15 side-dress (sample)',
      isSample: true,
    },
    {
      name: 'SEC-A2',
      areaValue: 0.6,
      areaUnit: 'hectares',
      shape: 'rectangle',
      crop: 'Tomato',
      plantingDate: isoOffsetDays(-50),
      expectedHarvestDate: isoOffsetDays(30),
      soilNote: 'Sandy loam near borehole',
      waterSource: 'irrigated',
      assignedWorkerIds: [],
      sampleStatus: 'problem_found',
      sampleLastScan: 'Leaf spot found on lower leaves (sample)',
      sampleLastTreatment: 'Mancozeb foliar spray (sample)',
      isSample: true,
    },
    {
      name: 'SEC-B1',
      areaValue: 0.8,
      areaUnit: 'hectares',
      shape: 'square',
      crop: 'Cassava',
      plantingDate: isoOffsetDays(-285),
      expectedHarvestDate: isoOffsetDays(14),
      soilNote: 'Deep sandy loam',
      waterSource: 'rain_fed',
      assignedWorkerIds: [],
      sampleStatus: 'harvest_soon',
      sampleLastScan: 'No major issues (sample)',
      sampleLastTreatment: 'Weeding completed (sample)',
      isSample: true,
    },
    {
      name: 'SEC-B2',
      areaValue: 2,
      areaUnit: 'plots',
      shape: 'tall',
      crop: 'Pepper',
      plantingDate: isoOffsetDays(-40),
      expectedHarvestDate: isoOffsetDays(70),
      soilNote: 'Slightly dry topsoil',
      waterSource: 'irrigated',
      assignedWorkerIds: [],
      sampleStatus: 'needs_attention',
      sampleLastScan: 'Mild yellowing — check water/nitrogen (sample)',
      sampleLastTreatment: 'Organic compost added (sample)',
      isSample: true,
    },
    {
      name: 'SEC-C1',
      areaValue: 0.5,
      areaUnit: 'hectares',
      shape: 'l_shape',
      crop: '',
      plantingDate: '',
      expectedHarvestDate: '',
      soilNote: 'Resting fallow plot before next yam season',
      waterSource: 'rain_fed',
      assignedWorkerIds: [],
      sampleStatus: 'resting',
      sampleLastScan: '',
      sampleLastTreatment: '',
      isSample: true,
    },
  ];

  for (const s of samples) {
    addMapSector(ownerId, s, true);
  }
}

export function deleteSampleMapData(ownerId: string): number {
  const current = listMapSectors(ownerId);
  const next = current.filter((s) => !s.isSample);
  const removed = current.length - next.length;
  writeJson(`${SECTORS_PREFIX}${ownerId}`, next);
  return removed;
}
