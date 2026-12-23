/**
 * Collects real facts from BEE's on-device records before every /api/ask call.
 * Never invents missing Codex entries, Price Guide entries, doses, or prices.
 */

import {
  getActiveHarvestRestriction,
  listCropRecords,
  type CropRecord,
} from './cropRecordStorage';
import { loadFarmRecords } from './farmRecordsStorage';
import type { SavedMixCalculation } from './mixCalculator';
import { searchCodex } from './codex';
import {
  getLastScanSettings,
  listStoredScans,
  type StoredScanRecord,
} from './scanStorage';

const MIX_CALCS_PREFIX = 'bee_mix_calcs_v1_';

export interface AskContextPayload {
  currentScan: {
    id: string;
    crop: string;
    growthStage?: string;
    problemName: string;
    problemType: string;
    confidence: 'low' | 'medium' | 'high';
    confidenceReason: string;
    sector: string;
    date: string;
    visibleSymptoms: string[];
    whatToDo: string[];
    remedies: Array<{
      type: string;
      active_ingredient: string;
      example_brands: string[];
      how_to_apply: string;
      timing: string;
      typical_dose_range: string;
      label_note: string;
      estimated_cost_naira: string;
      organic_alternative: string;
    }>;
    treatedDate?: string;
    treatedProduct?: string;
    recoveryOutcome?: string;
    isDemo: boolean;
  } | null;
  codexAvailable: boolean;
  codexMatches: Array<{ title: string; crop: string; summary: string }>;
  cropRecord: {
    crop: string;
    variety?: string;
    farmName: string;
    sector: string;
    plantingDate: string;
    stage: string;
    areaOrPlants: string;
    treatments: Array<{
      date: string;
      activeIngredient: string;
      brand?: string;
      amount?: string;
      unit?: string;
      method: string;
      waitingDays?: number | null;
      safeHarvestDate?: string | null;
      result?: string;
    }>;
    activeWaitingDate?: string | null;
    hasUnknownWaitingPeriod: boolean;
  } | null;
  farmProfile: {
    farmName?: string;
    state?: string;
    lga?: string;
    totalArea?: string;
    totalAreaUnit?: string;
  } | null;
  matchingPlot: {
    sector: string;
    size: string;
    soilType: string;
    currentCrop: string;
    waterSource: string;
  } | null;
  sectorId: string | null;
  farmSizeKnown: string | null;
  savedMix: {
    productName: string;
    category: string;
    farmSizeDisplay: string;
    summaryText: string;
    totalDisplay: string;
    costDisplay?: string;
    safeHarvestDate?: string;
    createdAt: string;
  } | null;
  priceGuideAvailable: boolean;
  priceGuideEntry: { crop: string; priceRange: string; date?: string } | null;
  daysSinceLastScan: number | null;
  daysSinceLastTreatment: number | null;
  checkedSources: string[];
}

function daysBetweenToday(dateStr?: string): number | null {
  if (!dateStr) return null;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return null;
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const d = new Date(parsed);
  const targetUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  const diff = Math.round((todayUtc - targetUtc) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff : 0;
}

function loadLatestSavedMix(userId: string, scanId?: string): SavedMixCalculation | null {
  try {
    const raw = window.localStorage.getItem(`${MIX_CALCS_PREFIX}${userId}`);
    if (!raw) return null;
    const list = JSON.parse(raw) as SavedMixCalculation[];
    if (!Array.isArray(list) || list.length === 0) return null;
    if (scanId) {
      const exact = list.find((item) => item.scanId === scanId);
      if (exact) return exact;
    }
    return list[0] ?? null;
  } catch {
    return null;
  }
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

function findMatchingScan(
  scans: StoredScanRecord[],
  question: string,
  preferredScanId?: string,
): StoredScanRecord | null {
  if (scans.length === 0) return null;
  if (preferredScanId) {
    const exact = scans.find((s) => s.id === preferredScanId);
    if (exact) return exact;
  }
  const tokens = tokenize(question);
  if (tokens.length > 0) {
    let best: StoredScanRecord | null = null;
    let bestScore = 0;
    for (const s of scans) {
      const hay = `${s.crop} ${s.problem} ${s.sector} ${(s.visibleSymptoms || []).join(' ')}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = s;
      }
    }
    if (best) return best;
  }
  return scans[0];
}

function findMatchingCropRecord(
  records: CropRecord[],
  scan: StoredScanRecord | null,
  question: string,
): CropRecord | null {
  if (records.length === 0) return null;
  if (scan) {
    const linked = records.find((r) => r.linkedScanIds?.includes(scan.id));
    if (linked) return linked;
    const bySector = records.find(
      (r) => r.sector.toLowerCase() === (scan.sector || '').toLowerCase() && r.status === 'active',
    );
    if (bySector) return bySector;
    const byCrop = records.find(
      (r) => r.crop.toLowerCase() === (scan.crop || '').toLowerCase() && r.status === 'active',
    );
    if (byCrop) return byCrop;
  }
  const tokens = tokenize(question);
  if (tokens.length > 0) {
    const matched = records.find((r) =>
      tokens.some((tok) => r.crop.toLowerCase().includes(tok) || r.sector.toLowerCase().includes(tok)),
    );
    if (matched) return matched;
  }
  return records.find((r) => r.status === 'active') ?? records[0];
}

/**
 * Gathers all available real farm facts from local storage for a question.
 * Crop Problem Codex and Price Guide screens are not yet built in this app,
 * so codexAvailable and priceGuideAvailable honestly report false.
 */
export function buildAskContext(
  userId: string,
  question: string,
  preferredScanId?: string,
): AskContextPayload {
  const checkedSources: string[] = [];

  const scans = listStoredScans(userId);
  const scan = findMatchingScan(scans, question, preferredScanId);
  if (scan) checkedSources.push('scan');

  const lastSettings = getLastScanSettings(userId);
  const cropRecords = listCropRecords(userId);
  const matchedCrop = findMatchingCropRecord(cropRecords, scan, question);
  if (matchedCrop) checkedSources.push('crop_record');

  const farmData = loadFarmRecords(userId);
  const hasFarmProfile = Boolean(
    farmData.profile.farmName || farmData.profile.totalAreaHa != null || farmData.profile.state,
  );
  if (hasFarmProfile) checkedSources.push('farm_profile');

  const sectorId = scan?.sector || matchedCrop?.sector || lastSettings.sector || null;
  const matchingPlot =
    sectorId && farmData.plots.length > 0
      ? farmData.plots.find((p) => p.sector.toLowerCase() === sectorId.toLowerCase()) ??
        farmData.plots[0]
      : farmData.plots[0] ?? null;
  if (matchingPlot) checkedSources.push('plot');

  const latestMix = loadLatestSavedMix(userId, scan?.id);
  const scanMix = scan?.mixCalculations?.[0];
  const savedMix = latestMix
    ? {
        productName: latestMix.productName,
        category: latestMix.category,
        farmSizeDisplay: `${latestMix.farmSize} ${latestMix.farmSizeUnit}`,
        summaryText: latestMix.summaryText,
        totalDisplay: latestMix.totalDisplay,
        costDisplay: latestMix.costDisplay,
        safeHarvestDate: latestMix.safeHarvestDate,
        createdAt: latestMix.createdAt,
      }
    : scanMix
      ? {
          productName: scanMix.productName,
          category: scanMix.category,
          farmSizeDisplay: '',
          summaryText: scanMix.summaryText,
          totalDisplay: scanMix.totalDisplay,
          costDisplay: scanMix.costDisplay,
          safeHarvestDate: scanMix.safeHarvestDate,
          createdAt: scanMix.createdAt,
        }
      : null;
  if (savedMix) checkedSources.push('saved_mix');

  const restriction = matchedCrop ? getActiveHarvestRestriction(matchedCrop) : null;
  const latestTreatmentDate =
    matchedCrop?.treatments?.[0]?.date || scan?.treated?.date || undefined;

  const totalAreaText =
    farmData.profile.totalAreaHa != null && farmData.profile.totalAreaHa > 0
      ? `${farmData.profile.totalAreaHa} ha`
      : null;

  const farmSizeKnown =
    matchedCrop?.areaOrPlants?.trim() ||
    matchingPlot?.size?.trim() ||
    totalAreaText ||
    (latestMix ? `${latestMix.farmSize} ${latestMix.farmSizeUnit}` : null);

  const codexQuery = [question, scan?.problem || '', scan?.crop || ''].join(' ').trim();
  const codexMatches = codexQuery
    ? searchCodex(codexQuery, scan?.crop || null, { limit: 3 }).map((entry) => ({
        title: entry.name,
        crop: entry.crop,
        summary: `${entry.symptomsShort} First step: ${entry.firstSteps[0] ?? ''}`,
      }))
    : [];
  if (codexMatches.length > 0) checkedSources.push('codex');

  return {
    currentScan: scan
      ? {
          id: scan.id,
          crop: scan.crop,
          growthStage: scan.growthStage,
          problemName: scan.problem,
          problemType: scan.problemType,
          confidence: scan.confidence,
          confidenceReason: scan.confidenceReason,
          sector: scan.sector,
          date: scan.date,
          visibleSymptoms: (scan.visibleSymptoms || []).slice(0, 6),
          whatToDo: (scan.whatToDo || []).slice(0, 5),
          remedies: (scan.remedies || []).slice(0, 3).map((r) => ({
            type: r.type,
            active_ingredient: r.active_ingredient,
            example_brands: (r.example_brands || []).slice(0, 3),
            how_to_apply: r.how_to_apply,
            timing: r.timing,
            typical_dose_range: r.typical_dose_range,
            label_note: r.label_note,
            estimated_cost_naira: r.estimated_cost_naira,
            organic_alternative: r.organic_alternative,
          })),
          treatedDate: scan.treated?.date,
          treatedProduct: scan.treated?.product,
          recoveryOutcome: scan.recoveryOutcome,
          isDemo: scan.isDemo,
        }
      : null,
    codexAvailable: true,
    codexMatches,
    cropRecord: matchedCrop
      ? {
          crop: matchedCrop.crop,
          variety: matchedCrop.variety,
          farmName: matchedCrop.farmName,
          sector: matchedCrop.sector,
          plantingDate: matchedCrop.plantingDate,
          stage: matchedCrop.stage,
          areaOrPlants: matchedCrop.areaOrPlants,
          treatments: (matchedCrop.treatments || []).slice(0, 5).map((tr) => ({
            date: tr.date,
            activeIngredient: tr.activeIngredient,
            brand: tr.brand,
            amount: tr.amount,
            unit: tr.unit,
            method: tr.method,
            waitingDays: tr.waitingDays ?? null,
            safeHarvestDate: tr.safeHarvestDate ?? null,
            result: tr.result,
          })),
          activeWaitingDate: restriction?.latestSafeDate ?? null,
          hasUnknownWaitingPeriod: Boolean(restriction?.hasUnknownWaitingPeriod),
        }
      : null,
    farmProfile: hasFarmProfile
      ? {
          farmName: farmData.profile.farmName || undefined,
          state: farmData.profile.state || undefined,
          lga: farmData.profile.lga || undefined,
          totalArea:
            farmData.profile.totalAreaHa != null && farmData.profile.totalAreaHa > 0
              ? String(farmData.profile.totalAreaHa)
              : undefined,
          totalAreaUnit:
            farmData.profile.totalAreaHa != null && farmData.profile.totalAreaHa > 0
              ? 'ha'
              : undefined,
        }
      : null,
    matchingPlot: matchingPlot
      ? {
          sector: matchingPlot.sector,
          size: matchingPlot.size,
          soilType: farmData.profile.soilType || '',
          currentCrop: matchingPlot.currentCrop,
          waterSource: farmData.profile.waterSource || '',
        }
      : null,
    sectorId,
    farmSizeKnown,
    savedMix,
    priceGuideAvailable: false,
    priceGuideEntry: null,
    daysSinceLastScan: daysBetweenToday(scan?.date || scan?.createdAt),
    daysSinceLastTreatment: daysBetweenToday(latestTreatmentDate),
    checkedSources,
  };
}
