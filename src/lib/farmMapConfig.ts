/**
 * farmMapConfig.ts
 *
 * Editable crop duration, yield range, and harvest window reference file
 * for the BEE Farm Map PRO preview.
 *
 * IMPORTANT: Never invent numbers. Set yieldLow/yieldHigh to null when no
 * reliable estimate is available so the app honestly says "No estimate yet".
 */

export const FARM_MAP_YIELD_NOTICE =
  'Estimate. Yield depends on weather, seed, soil and care.';

export const FREE_FARM_MAP_OWN_SECTOR_LIMIT = 1;

export type AreaUnit = 'sqm' | 'plots' | 'acres' | 'hectares';
export const AREA_UNITS: AreaUnit[] = ['sqm', 'plots', 'acres', 'hectares'];

/** Standard conversion to square metres for proportional schematic layout only (not survey accuracy). */
export const AREA_UNIT_TO_SQM: Record<AreaUnit, number> = {
  sqm: 1,
  plots: 450, // Typical Nigerian plot ~ 15m × 30m (approximate)
  acres: 4046.86,
  hectares: 10000,
};

export interface CropMapReference {
  cropKey: string;
  cropName: string;
  /** Typical days from planting to harvest (used to estimate growth stage only). */
  typicalDurationDays: number | null;
  /** Expected yield per hectare (low–high). null = no data yet. */
  yieldUnit: string;
  yieldPerHaLow: number | null;
  yieldPerHaHigh: number | null;
  harvestWindowNote: string;
}

export const CROP_MAP_REFERENCES: CropMapReference[] = [
  {
    cropKey: 'maize',
    cropName: 'Maize',
    typicalDurationDays: 105,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 1.5,
    yieldPerHaHigh: 3.5,
    harvestWindowNote: 'About 90 to 120 days after planting (dry grain)',
  },
  {
    cropKey: 'cassava',
    cropName: 'Cassava',
    typicalDurationDays: 300,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 8,
    yieldPerHaHigh: 18,
    harvestWindowNote: 'About 9 to 12 months after planting',
  },
  {
    cropKey: 'tomato',
    cropName: 'Tomato',
    typicalDurationDays: 85,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 8,
    yieldPerHaHigh: 20,
    harvestWindowNote: 'About 70 to 100 days after transplanting',
  },
  {
    cropKey: 'pepper',
    cropName: 'Pepper',
    typicalDurationDays: 110,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 4,
    yieldPerHaHigh: 10,
    harvestWindowNote: 'About 90 to 130 days after transplanting',
  },
  {
    cropKey: 'yam',
    cropName: 'Yam',
    typicalDurationDays: 240,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 7,
    yieldPerHaHigh: 15,
    harvestWindowNote: 'About 7 to 9 months after planting',
  },
  {
    cropKey: 'rice',
    cropName: 'Rice',
    typicalDurationDays: 120,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: 2,
    yieldPerHaHigh: 4.5,
    harvestWindowNote: 'About 105 to 135 days after planting',
  },
  {
    cropKey: 'cocoa',
    cropName: 'Cocoa',
    typicalDurationDays: null,
    yieldUnit: 'kg / ha',
    yieldPerHaLow: null,
    yieldPerHaHigh: null,
    harvestWindowNote: 'Tree crop; main and light harvests depend on tree age.',
  },
  {
    cropKey: 'plantain',
    cropName: 'Plantain',
    typicalDurationDays: 365,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: null,
    yieldPerHaHigh: null,
    harvestWindowNote: 'About 10 to 14 months after planting; no verified yield range yet.',
  },
  {
    cropKey: 'beans',
    cropName: 'Beans',
    typicalDurationDays: 75,
    yieldUnit: 'tonnes / ha',
    yieldPerHaLow: null,
    yieldPerHaHigh: null,
    harvestWindowNote: 'About 65 to 85 days; no verified yield range yet.',
  },
];

export function findCropReference(cropName: string): CropMapReference | null {
  const norm = cropName.trim().toLowerCase();
  if (!norm) return null;
  return (
    CROP_MAP_REFERENCES.find(
      (r) => r.cropKey === norm || r.cropName.toLowerCase() === norm || norm.includes(r.cropKey),
    ) ?? null
  );
}
