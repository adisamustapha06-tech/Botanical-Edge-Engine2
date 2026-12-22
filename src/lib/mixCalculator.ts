import type { ScanRemedy } from './scanConfig';

export type MixCategory = 'fertilizer' | 'spray';
export type FarmSizeUnit = 'plants' | 'sqm' | 'hectares';
export type SprayVolumeMode = 'l_per_hectare' | 'tanks_per_plot';

export type FertilizerRateUnit = 'g_per_plant' | 'kg_per_hectare';
export type SprayRateUnit =
  | 'ml_per_15l'
  | 'g_per_15l'
  | 'ml_per_litre'
  | 'g_per_litre'
  | 'l_per_hectare'
  | 'kg_per_hectare';

export type MixRateUnit = FertilizerRateUnit | SprayRateUnit;

export const SQM_PER_HECTARE = 10_000;
export const DEFAULT_PLANTS_PER_HECTARE = 10_000;
export const ML_PER_BOTTLE_CAP = 5;
export const G_PER_BOTTLE_CAP = 5;
export const G_PER_MILK_TIN = 150;
export const ML_PER_MILK_TIN = 170;

export interface ParsedDoseRange {
  min: number;
  max: number;
  unit?: MixRateUnit;
  raw: string;
}

export interface ParsedPriceRange {
  min: number;
  max: number;
  raw: string;
}

export interface MixInput {
  category: MixCategory;
  productName: string;
  farmSize: number;
  farmSizeUnit: FarmSizeUnit;
  plantsPerHectare?: number;
  growthStage?: string;
  rate: number;
  rateUnit: MixRateUnit;
  // Spray inputs
  knapsackLitres?: number;
  sprayVolumeMode?: SprayVolumeMode;
  sprayLitresPerHectare?: number;
  tanksPerPlot?: number;
  // Cost & waiting period (optional, never guessed)
  shopPriceNaira?: number;
  shopPackSize?: number; // e.g., 50 kg bag or 1 L / 1000 g pack
  estimatedPriceMin?: number;
  estimatedPriceMax?: number;
  waitingPeriodDays?: number;
}

export interface MixWorkingStep {
  key: string;
  value: string;
}

export interface MixResult {
  category: MixCategory;
  productName: string;
  areaHectares: number;
  estimatedPlants: number;
  // Fertilizer values
  amountPerPlantG?: number;
  amountPerHectareKg?: number;
  totalKg?: number;
  totalGrams?: number;
  bags50kg?: number;
  // Spray values
  productUnit?: 'ml' | 'g';
  productPerTank?: number;
  tanksNeeded?: number;
  totalSprayVolumeL?: number;
  totalProductAmount?: number; // in productUnit (ml or g)
  // Household measure helpers
  bottleCaps: number;
  milkTins: number;
  measureUnit: 'g' | 'ml';
  // Cost (in Naira)
  exactCostNaira?: number;
  estimatedCostMin?: number;
  estimatedCostMax?: number;
  // Waiting period (ONLY set when farmer typed days)
  safeHarvestDate?: string;
  waitingPeriodDays?: number;
  // Warnings & step-by-step math
  unusuallyLarge: boolean;
  largeWarningCodes: ('large_farm' | 'high_fertilizer' | 'high_spray_volume' | 'many_tanks' | 'high_dose_plant')[];
  workingLines: string[];
}

export interface MixValidationError {
  field:
    | 'farmSize'
    | 'plantsPerHectare'
    | 'rate'
    | 'knapsackLitres'
    | 'sprayLitresPerHectare'
    | 'tanksPerPlot'
    | 'shopPriceNaira'
    | 'shopPackSize'
    | 'waitingPeriodDays';
  code: 'required' | 'non_positive' | 'too_large' | 'invalid';
}

export interface SavedMixCalculation {
  id: string;
  scanId?: string;
  productName: string;
  category: MixCategory;
  farmSize: number;
  farmSizeUnit: FarmSizeUnit;
  rate: number;
  rateUnit: MixRateUnit;
  summaryText: string;
  totalDisplay: string;
  costDisplay?: string;
  safeHarvestDate?: string;
  createdAt: string;
}

export function isSprayRemedy(remedy: ScanRemedy): boolean {
  return (
    remedy.type === 'fungicide' ||
    remedy.type === 'insecticide' ||
    remedy.how_to_apply === 'spray' ||
    remedy.how_to_apply === 'foliar'
  );
}

/**
 * Parse a typical dose range string from a scan remedy (never invents a rate if missing).
 */
export function parseDoseRange(raw?: string): ParsedDoseRange | null {
  if (!raw || typeof raw !== 'string') return null;
  const text = raw.toLowerCase();

  // Handle "1 to 2 bags (50 kg) per hectare" -> 50..100 kg/ha
  const bagMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:to|sí|ruo|zuwa|–|-)\s*(\d+(?:\.\d+)?)\s*bags?\s*(?:\((\d+)\s*kg\))?/);
  if (bagMatch) {
    const bagKg = bagMatch[3] ? Number(bagMatch[3]) : 50;
    return {
      min: Number(bagMatch[1]) * bagKg,
      max: Number(bagMatch[2]) * bagKg,
      unit: 'kg_per_hectare',
      raw,
    };
  }

  // Standard "X to Y" or "X - Y" numeric range
  const rangeMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:to|sí|ruo|zuwa|–|-)\s*(\d+(?:\.\d+)?)/);
  if (!rangeMatch) return null;

  const min = Number(rangeMatch[1]);
  const max = Number(rangeMatch[2]);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max <= 0) {
    return null;
  }

  let unit: MixRateUnit | undefined;
  if (/15\s*l|knapsack|feshin/.test(text)) {
    unit = /\bml\b|millilit/.test(text) ? 'ml_per_15l' : 'g_per_15l';
  } else if (/\bkg\b|kilogram/.test(text) && /ha|hectare|hekt|hekta/.test(text)) {
    unit = 'kg_per_hectare';
  } else if (/\bg\b|gram/.test(text) && /plant|stand|igi|osisi|shuka/.test(text)) {
    unit = 'g_per_plant';
  } else if (/\bml\b|millilit/.test(text) && /litre|liter|\bl\b/.test(text)) {
    unit = 'ml_per_litre';
  } else if (/\bg\b|gram/.test(text) && /litre|liter|\bl\b/.test(text)) {
    unit = 'g_per_litre';
  } else if (/\bl\b|litre|liter/.test(text) && /ha|hectare|hekt|hekta/.test(text)) {
    unit = 'l_per_hectare';
  }

  return { min, max, unit, raw };
}

/**
 * Parse a Naira cost range string such as "₦38,000 – ₦48,000 per 50 kg bag".
 */
export function parseNairaRange(raw?: string): ParsedPriceRange | null {
  if (!raw || typeof raw !== 'string') return null;
  const cleaned = raw.replace(/,/g, '');
  const match = cleaned.match(/(\d+(?:\.\d+)?)\s*(?:to|–|-)\s*₦?\s*(\d+(?:\.\d+)?)/i);
  if (!match) return null;
  const min = Number(match[1]);
  const max = Number(match[2]);
  if (!Number.isFinite(min) || !Number.isFinite(max) || min <= 0 || max <= 0) return null;
  return { min, max, raw };
}

export function validateMixInput(input: MixInput): MixValidationError[] {
  const errors: MixValidationError[] = [];

  if (!Number.isFinite(input.farmSize)) {
    errors.push({ field: 'farmSize', code: 'required' });
  } else if (input.farmSize <= 0) {
    errors.push({ field: 'farmSize', code: 'non_positive' });
  } else if (
    (input.farmSizeUnit === 'hectares' && input.farmSize > 50_000) ||
    (input.farmSizeUnit === 'sqm' && input.farmSize > 500_000_000) ||
    (input.farmSizeUnit === 'plants' && input.farmSize > 100_000_000)
  ) {
    errors.push({ field: 'farmSize', code: 'too_large' });
  }

  const pph = input.plantsPerHectare ?? DEFAULT_PLANTS_PER_HECTARE;
  if (!Number.isFinite(pph) || pph <= 0) {
    errors.push({ field: 'plantsPerHectare', code: 'non_positive' });
  } else if (pph > 500_000) {
    errors.push({ field: 'plantsPerHectare', code: 'too_large' });
  }

  if (!Number.isFinite(input.rate)) {
    errors.push({ field: 'rate', code: 'required' });
  } else if (input.rate <= 0) {
    errors.push({ field: 'rate', code: 'non_positive' });
  } else if (input.rate > 10_000) {
    errors.push({ field: 'rate', code: 'too_large' });
  }

  if (input.category === 'spray') {
    const tank = input.knapsackLitres;
    if (tank === undefined || !Number.isFinite(tank)) {
      errors.push({ field: 'knapsackLitres', code: 'required' });
    } else if (tank <= 0) {
      errors.push({ field: 'knapsackLitres', code: 'non_positive' });
    } else if (tank > 1_000) {
      errors.push({ field: 'knapsackLitres', code: 'too_large' });
    }

    if (input.sprayVolumeMode === 'tanks_per_plot') {
      const tpp = input.tanksPerPlot;
      if (tpp === undefined || !Number.isFinite(tpp)) {
        errors.push({ field: 'tanksPerPlot', code: 'required' });
      } else if (tpp <= 0) {
        errors.push({ field: 'tanksPerPlot', code: 'non_positive' });
      } else if (tpp > 50_000) {
        errors.push({ field: 'tanksPerPlot', code: 'too_large' });
      }
    } else {
      const lph = input.sprayLitresPerHectare;
      if (lph === undefined || !Number.isFinite(lph)) {
        errors.push({ field: 'sprayLitresPerHectare', code: 'required' });
      } else if (lph <= 0) {
        errors.push({ field: 'sprayLitresPerHectare', code: 'non_positive' });
      } else if (lph > 10_000) {
        errors.push({ field: 'sprayLitresPerHectare', code: 'too_large' });
      }
    }
  }

  if (input.shopPriceNaira !== undefined) {
    if (!Number.isFinite(input.shopPriceNaira) || input.shopPriceNaira <= 0) {
      errors.push({ field: 'shopPriceNaira', code: 'non_positive' });
    } else if (input.shopPriceNaira > 100_000_000) {
      errors.push({ field: 'shopPriceNaira', code: 'too_large' });
    }
  }

  if (input.shopPackSize !== undefined) {
    if (!Number.isFinite(input.shopPackSize) || input.shopPackSize <= 0) {
      errors.push({ field: 'shopPackSize', code: 'non_positive' });
    }
  }

  if (input.waitingPeriodDays !== undefined) {
    if (!Number.isFinite(input.waitingPeriodDays) || input.waitingPeriodDays < 0) {
      errors.push({ field: 'waitingPeriodDays', code: 'non_positive' });
    } else if (input.waitingPeriodDays > 365) {
      errors.push({ field: 'waitingPeriodDays', code: 'too_large' });
    }
  }

  return errors;
}

export function formatNum(val: number, maxDecimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  if (val >= 100) return Math.round(val).toLocaleString('en-NG');
  const factor = Math.pow(10, maxDecimals);
  return (Math.round(val * factor) / factor).toLocaleString('en-NG', {
    maximumFractionDigits: maxDecimals,
  });
}

export function formatNaira(val: number): string {
  if (!Number.isFinite(val)) return '₦0';
  return `₦${Math.round(val).toLocaleString('en-NG')}`;
}

/**
 * Pure calculation function for Fertilizer and Spray mixing.
 * Never invents rates or pre-harvest waiting periods.
 */
export function calculateMix(input: MixInput, now: Date = new Date()): MixResult {
  const pph = input.plantsPerHectare && input.plantsPerHectare > 0
    ? input.plantsPerHectare
    : DEFAULT_PLANTS_PER_HECTARE;

  let areaHectares = 0;
  let estimatedPlants = 0;
  const workingLines: string[] = [];

  if (input.farmSizeUnit === 'hectares') {
    areaHectares = input.farmSize;
    estimatedPlants = areaHectares * pph;
    workingLines.push(
      `Farm area = ${formatNum(areaHectares, 3)} ha (≈ ${formatNum(estimatedPlants, 0)} plants at ${formatNum(pph, 0)} plants/ha)`,
    );
  } else if (input.farmSizeUnit === 'sqm') {
    areaHectares = input.farmSize / SQM_PER_HECTARE;
    estimatedPlants = areaHectares * pph;
    workingLines.push(
      `Farm area = ${formatNum(input.farmSize, 0)} m² ÷ 10,000 = ${formatNum(areaHectares, 4)} ha (≈ ${formatNum(estimatedPlants, 0)} plants)`,
    );
  } else {
    estimatedPlants = input.farmSize;
    areaHectares = estimatedPlants / pph;
    workingLines.push(
      `Farm size = ${formatNum(estimatedPlants, 0)} plants ÷ ${formatNum(pph, 0)} plants/ha = ${formatNum(areaHectares, 4)} ha`,
    );
  }

  const largeWarningCodes: MixResult['largeWarningCodes'] = [];
  if (areaHectares > 50) largeWarningCodes.push('large_farm');

  // Optional waiting period (ONLY when typed by farmer)
  let safeHarvestDate: string | undefined;
  let waitingPeriodDays: number | undefined;
  if (input.waitingPeriodDays !== undefined && input.waitingPeriodDays > 0) {
    waitingPeriodDays = Math.round(input.waitingPeriodDays);
    const target = new Date(now.getTime());
    target.setDate(target.getDate() + waitingPeriodDays);
    safeHarvestDate = target.toLocaleDateString('en-NG', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    workingLines.push(
      `Waiting period = ${waitingPeriodDays} days from label → do not harvest before ${safeHarvestDate}`,
    );
  }

  if (input.category === 'fertilizer') {
    let amountPerPlantG = 0;
    let amountPerHectareKg = 0;

    if (input.rateUnit === 'g_per_plant') {
      amountPerPlantG = input.rate;
      amountPerHectareKg = (amountPerPlantG * pph) / 1000;
      workingLines.push(
        `Per plant = ${formatNum(amountPerPlantG, 1)} g`,
        `Per hectare = ${formatNum(amountPerPlantG, 1)} g × ${formatNum(pph, 0)} ÷ 1,000 = ${formatNum(amountPerHectareKg, 1)} kg/ha`,
      );
    } else {
      amountPerHectareKg = input.rate;
      amountPerPlantG = (amountPerHectareKg * 1000) / pph;
      workingLines.push(
        `Per hectare = ${formatNum(amountPerHectareKg, 1)} kg/ha`,
        `Per plant = ${formatNum(amountPerHectareKg, 1)} kg × 1,000 ÷ ${formatNum(pph, 0)} = ${formatNum(amountPerPlantG, 1)} g/plant`,
      );
    }

    const totalGrams = amountPerPlantG * estimatedPlants;
    const totalKg = totalGrams / 1000;
    const bags50kg = totalKg / 50;
    const bottleCaps = totalGrams / G_PER_BOTTLE_CAP;
    const milkTins = totalGrams / G_PER_MILK_TIN;

    workingLines.push(
      `Total = ${formatNum(amountPerHectareKg, 1)} kg/ha × ${formatNum(areaHectares, 4)} ha = ${formatNum(totalKg, 2)} kg (${formatNum(totalGrams, 0)} g)`,
      `50 kg bags = ${formatNum(totalKg, 2)} ÷ 50 = ${formatNum(bags50kg, 2)} bags`,
    );

    if (totalKg > 5_000) largeWarningCodes.push('high_fertilizer');
    if (amountPerPlantG > 100) largeWarningCodes.push('high_dose_plant');

    let exactCostNaira: number | undefined;
    let estimatedCostMin: number | undefined;
    let estimatedCostMax: number | undefined;

    if (input.shopPriceNaira && input.shopPriceNaira > 0) {
      const packKg = input.shopPackSize && input.shopPackSize > 0 ? input.shopPackSize : 50;
      exactCostNaira = (totalKg / packKg) * input.shopPriceNaira;
      workingLines.push(
        `Cost = (${formatNum(totalKg, 2)} kg ÷ ${formatNum(packKg, 0)} kg pack) × ${formatNaira(input.shopPriceNaira)} = ${formatNaira(exactCostNaira)}`,
      );
    } else if (input.estimatedPriceMin && input.estimatedPriceMax) {
      const packKg = input.shopPackSize && input.shopPackSize > 0 ? input.shopPackSize : 50;
      estimatedCostMin = (totalKg / packKg) * input.estimatedPriceMin;
      estimatedCostMax = (totalKg / packKg) * input.estimatedPriceMax;
      workingLines.push(
        `Estimated cost (at ${formatNaira(input.estimatedPriceMin)}–${formatNaira(input.estimatedPriceMax)} per ${packKg} kg) = ${formatNaira(estimatedCostMin)} – ${formatNaira(estimatedCostMax)}`,
      );
    }

    return {
      category: 'fertilizer',
      productName: input.productName.trim() || 'Fertilizer',
      areaHectares,
      estimatedPlants,
      amountPerPlantG,
      amountPerHectareKg,
      totalKg,
      totalGrams,
      bags50kg,
      bottleCaps,
      milkTins,
      measureUnit: 'g',
      exactCostNaira,
      estimatedCostMin,
      estimatedCostMax,
      safeHarvestDate,
      waitingPeriodDays,
      unusuallyLarge: largeWarningCodes.length > 0,
      largeWarningCodes,
      workingLines,
    };
  }

  // Spray calculation
  const tankL = input.knapsackLitres && input.knapsackLitres > 0 ? input.knapsackLitres : 15;
  let totalSprayVolumeL = 0;
  let tanksNeeded = 0;

  if (input.sprayVolumeMode === 'tanks_per_plot' && input.tanksPerPlot) {
    tanksNeeded = input.tanksPerPlot;
    totalSprayVolumeL = tanksNeeded * tankL;
    workingLines.push(
      `Tanks = ${formatNum(tanksNeeded, 2)} tanks × ${formatNum(tankL, 1)} L = ${formatNum(totalSprayVolumeL, 1)} L total water`,
    );
  } else {
    const lph = input.sprayLitresPerHectare && input.sprayLitresPerHectare > 0
      ? input.sprayLitresPerHectare
      : 200;
    totalSprayVolumeL = lph * areaHectares;
    tanksNeeded = totalSprayVolumeL / tankL;
    workingLines.push(
      `Spray volume = ${formatNum(lph, 0)} L/ha × ${formatNum(areaHectares, 4)} ha = ${formatNum(totalSprayVolumeL, 1)} L`,
      `Tanks needed = ${formatNum(totalSprayVolumeL, 1)} L ÷ ${formatNum(tankL, 1)} L tank = ${formatNum(tanksNeeded, 2)} tanks`,
    );
  }

  let productUnit: 'ml' | 'g' = 'ml';
  let productPerTank = 0;
  let totalProductAmount = 0;

  switch (input.rateUnit) {
    case 'ml_per_15l':
      productUnit = 'ml';
      productPerTank = (input.rate / 15) * tankL;
      totalProductAmount = productPerTank * tanksNeeded;
      workingLines.push(
        `Per ${formatNum(tankL, 1)} L tank = ${formatNum(input.rate, 1)} ml ÷ 15 × ${formatNum(tankL, 1)} = ${formatNum(productPerTank, 1)} ml`,
      );
      break;
    case 'g_per_15l':
      productUnit = 'g';
      productPerTank = (input.rate / 15) * tankL;
      totalProductAmount = productPerTank * tanksNeeded;
      workingLines.push(
        `Per ${formatNum(tankL, 1)} L tank = ${formatNum(input.rate, 1)} g ÷ 15 × ${formatNum(tankL, 1)} = ${formatNum(productPerTank, 1)} g`,
      );
      break;
    case 'ml_per_litre':
      productUnit = 'ml';
      productPerTank = input.rate * tankL;
      totalProductAmount = input.rate * totalSprayVolumeL;
      workingLines.push(
        `Per ${formatNum(tankL, 1)} L tank = ${formatNum(input.rate, 1)} ml/L × ${formatNum(tankL, 1)} L = ${formatNum(productPerTank, 1)} ml`,
      );
      break;
    case 'g_per_litre':
      productUnit = 'g';
      productPerTank = input.rate * tankL;
      totalProductAmount = input.rate * totalSprayVolumeL;
      workingLines.push(
        `Per ${formatNum(tankL, 1)} L tank = ${formatNum(input.rate, 1)} g/L × ${formatNum(tankL, 1)} L = ${formatNum(productPerTank, 1)} g`,
      );
      break;
    case 'l_per_hectare':
      productUnit = 'ml';
      totalProductAmount = input.rate * areaHectares * 1000;
      productPerTank = tanksNeeded > 0 ? totalProductAmount / tanksNeeded : 0;
      workingLines.push(
        `Total product = ${formatNum(input.rate, 2)} L/ha × ${formatNum(areaHectares, 4)} ha = ${formatNum(totalProductAmount / 1000, 2)} L (${formatNum(totalProductAmount, 0)} ml)`,
        `Per tank = ${formatNum(totalProductAmount, 0)} ml ÷ ${formatNum(tanksNeeded, 2)} tanks = ${formatNum(productPerTank, 1)} ml`,
      );
      break;
    case 'kg_per_hectare':
    default:
      productUnit = 'g';
      totalProductAmount = input.rate * areaHectares * 1000;
      productPerTank = tanksNeeded > 0 ? totalProductAmount / tanksNeeded : 0;
      workingLines.push(
        `Total product = ${formatNum(input.rate, 2)} kg/ha × ${formatNum(areaHectares, 4)} ha = ${formatNum(totalProductAmount / 1000, 2)} kg (${formatNum(totalProductAmount, 0)} g)`,
        `Per tank = ${formatNum(totalProductAmount, 0)} g ÷ ${formatNum(tanksNeeded, 2)} tanks = ${formatNum(productPerTank, 1)} g`,
      );
      break;
  }

  workingLines.push(
    `Total product needed = ${formatNum(productPerTank, 1)} ${productUnit} × ${formatNum(tanksNeeded, 2)} tanks = ${formatNum(totalProductAmount, 1)} ${productUnit}`,
  );

  const bottleCaps =
    productUnit === 'ml'
      ? productPerTank / ML_PER_BOTTLE_CAP
      : productPerTank / G_PER_BOTTLE_CAP;
  const milkTins =
    productUnit === 'ml'
      ? totalProductAmount / ML_PER_MILK_TIN
      : totalProductAmount / G_PER_MILK_TIN;

  if (totalSprayVolumeL > 500) largeWarningCodes.push('high_spray_volume');
  if (tanksNeeded > 100) largeWarningCodes.push('many_tanks');

  let exactCostNaira: number | undefined;
  let estimatedCostMin: number | undefined;
  let estimatedCostMax: number | undefined;

  if (input.shopPriceNaira && input.shopPriceNaira > 0) {
    const packAmt = input.shopPackSize && input.shopPackSize > 0 ? input.shopPackSize : 1000;
    exactCostNaira = (totalProductAmount / packAmt) * input.shopPriceNaira;
    workingLines.push(
      `Cost = (${formatNum(totalProductAmount, 1)} ${productUnit} ÷ ${formatNum(packAmt, 0)} ${productUnit} pack) × ${formatNaira(input.shopPriceNaira)} = ${formatNaira(exactCostNaira)}`,
    );
  } else if (input.estimatedPriceMin && input.estimatedPriceMax) {
    estimatedCostMin = input.estimatedPriceMin;
    estimatedCostMax = input.estimatedPriceMax;
    workingLines.push(
      `Estimated pack cost range = ${formatNaira(estimatedCostMin)} – ${formatNaira(estimatedCostMax)} (prices vary by market)`,
    );
  }

  return {
    category: 'spray',
    productName: input.productName.trim() || 'Spray',
    areaHectares,
    estimatedPlants,
    productUnit,
    productPerTank,
    tanksNeeded,
    totalSprayVolumeL,
    totalProductAmount,
    bottleCaps,
    milkTins,
    measureUnit: productUnit,
    exactCostNaira,
    estimatedCostMin,
    estimatedCostMax,
    safeHarvestDate,
    waitingPeriodDays,
    unusuallyLarge: largeWarningCodes.length > 0,
    largeWarningCodes,
    workingLines,
  };
}
