/**
 * priceGuide.ts
 *
 * Editable market price estimates for Nigerian crops.
 * Always display the estimate notice and date. Never invent prices for
 * crops that are not listed here — honestly show "No estimate yet".
 *
 * Notice: Estimate. Prices vary by market and season.
 */

export const PRICE_GUIDE_NOTICE =
  'Estimate. Prices vary by market and season.';

export const PRICE_GUIDE_UPDATED_DATE = '2026-12-01';

export interface PriceGuideEntry {
  cropKey: string;
  cropName: string;
  unit: string;
  lowNaira: number | null;
  highNaira: number | null;
  updatedDate: string;
  note?: string;
}

/**
 * Editable reference ranges (NGN). Set lowNaira/highNaira to null when no
 * reliable estimate is entered yet.
 */
export const PRICE_GUIDE_ENTRIES: PriceGuideEntry[] = [
  {
    cropKey: 'maize',
    cropName: 'Maize (dry grain)',
    unit: 'bag (~100 kg)',
    lowNaira: 62000,
    highNaira: 78000,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'Dry, clean grain; prices shift between harvest and dry season.',
  },
  {
    cropKey: 'rice',
    cropName: 'Rice (local milled)',
    unit: 'bag (~50 kg)',
    lowNaira: 68000,
    highNaira: 88000,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'De-stoned milled rice; paddy trades lower per bag.',
  },
  {
    cropKey: 'cassava',
    cropName: 'Cassava (fresh roots)',
    unit: 'tonne',
    lowNaira: 120000,
    highNaira: 175000,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'Depends on starch content and distance to processing mill.',
  },
  {
    cropKey: 'yam',
    cropName: 'Yam (medium tubers)',
    unit: 'kg',
    lowNaira: 900,
    highNaira: 1450,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'Tubers are often priced per heap or 100 tubers at the market.',
  },
  {
    cropKey: 'tomato',
    cropName: 'Tomato (fresh)',
    unit: 'basket',
    lowNaira: 22000,
    highNaira: 48000,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'Seasonal swings are large between wet and dry months.',
  },
  {
    cropKey: 'pepper',
    cropName: 'Pepper (rodo / tatashe)',
    unit: 'basket',
    lowNaira: 25000,
    highNaira: 52000,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'Prices depend on variety, freshness, and basket size.',
  },
  {
    cropKey: 'beans',
    cropName: 'Beans (cowpea)',
    unit: 'bag (~100 kg)',
    lowNaira: null,
    highNaira: null,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'No verified estimate entered yet. Add your local market price below.',
  },
  {
    cropKey: 'cocoa',
    cropName: 'Cocoa (dry beans)',
    unit: 'kg',
    lowNaira: null,
    highNaira: null,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'No verified estimate entered yet. Check with your local cooperative or buyer.',
  },
  {
    cropKey: 'plantain',
    cropName: 'Plantain (unripe)',
    unit: 'kg',
    lowNaira: null,
    highNaira: null,
    updatedDate: PRICE_GUIDE_UPDATED_DATE,
    note: 'No verified estimate entered yet. Often sold per bunch.',
  },
];

export function formatNairaRange(low: number | null, high: number | null): string | null {
  if (low == null || high == null || low <= 0 || high <= 0) return null;
  const fmt = new Intl.NumberFormat('en-NG');
  return `₦${fmt.format(low)} – ₦${fmt.format(high)}`;
}

// ---------- Farmer-entered local market prices (stored on device) ----------

const MARKET_PRICES_PREFIX = 'bee_market_prices_v1_';

export interface FarmerMarketPrice {
  id: string;
  crop: string;
  market: string;
  unit: string;
  priceNaira: number;
  date: string;
  note?: string;
  createdAt: string;
}

export function listFarmerMarketPrices(ownerId: string): FarmerMarketPrice[] {
  if (!ownerId) return [];
  try {
    const raw = window.localStorage.getItem(`${MARKET_PRICES_PREFIX}${ownerId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as FarmerMarketPrice[]) : [];
  } catch {
    return [];
  }
}

export function addFarmerMarketPrice(
  ownerId: string,
  entry: Omit<FarmerMarketPrice, 'id' | 'createdAt'>,
): FarmerMarketPrice | null {
  if (!ownerId || !entry.crop.trim() || !Number.isFinite(entry.priceNaira) || entry.priceNaira <= 0) {
    return null;
  }
  const saved: FarmerMarketPrice = {
    id: `mp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    crop: entry.crop.trim(),
    market: entry.market.trim(),
    unit: entry.unit.trim() || 'kg',
    priceNaira: Math.round(entry.priceNaira),
    date: entry.date || new Date().toISOString().slice(0, 10),
    note: entry.note?.trim() || '',
    createdAt: new Date().toISOString(),
  };
  try {
    const current = listFarmerMarketPrices(ownerId);
    window.localStorage.setItem(
      `${MARKET_PRICES_PREFIX}${ownerId}`,
      JSON.stringify([saved, ...current]),
    );
    return saved;
  } catch {
    return null;
  }
}

export function deleteFarmerMarketPrice(ownerId: string, id: string): boolean {
  if (!ownerId) return false;
  try {
    const current = listFarmerMarketPrices(ownerId);
    const next = current.filter((item) => item.id !== id);
    if (next.length === current.length) return false;
    window.localStorage.setItem(`${MARKET_PRICES_PREFIX}${ownerId}`, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}
