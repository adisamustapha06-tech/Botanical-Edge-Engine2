/**
 * marketplaceStore.ts
 *
 * Shared on-device products and orders module for BEE Marketplace.
 * Both the farmer's "MY SHOP" screens and the buyer pages use these exact
 * functions so a remote backend can replace localStorage later without
 * changing screen components:
 *
 *   addProduct, updateProduct, listProducts,
 *   createOrder, updateOrderStatus, listOrders
 *
 * No limit on products or orders.
 */

import { addFarmMoneyEntry } from './farmRecordsStorage';
import { getActiveHarvestRestriction, listCropRecords, type CropRecord } from './cropRecordStorage';
import { listStoredScans, type StoredScanRecord } from './scanStorage';

const PRODUCTS_KEY = 'bee_mkt_products_v1';
const ORDERS_KEY = 'bee_mkt_orders_v1';
const SHOP_PROFILE_PREFIX = 'bee_mkt_shop_profile_v1_';
const REPORTS_PREFIX = 'bee_mkt_reports_v1_';
const BLOCKED_PREFIX = 'bee_mkt_blocked_v1_';
const SAMPLE_INIT_PREFIX = 'bee_mkt_sample_seen_v1_';

export const MAX_PRODUCT_PHOTOS = 4;
export const MAX_PRODUCT_PHOTO_BYTES = 1_000_000; // under 1 MB

export type ProductCategory =
  | 'grains'
  | 'tubers'
  | 'vegetables'
  | 'fruits'
  | 'cash_crops'
  | 'legumes'
  | 'spices_herbs'
  | 'other';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'grains',
  'tubers',
  'vegetables',
  'fruits',
  'cash_crops',
  'legumes',
  'spices_herbs',
  'other',
];

export type ProductUnit = 'kg' | 'bag_100kg' | 'tonne' | 'basket' | 'piece';

export const PRODUCT_UNITS: ProductUnit[] = [
  'kg',
  'bag_100kg',
  'tonne',
  'basket',
  'piece',
];

export type ProductGrade = 'A' | 'B' | 'C';

export const PRODUCT_GRADES: ProductGrade[] = ['A', 'B', 'C'];

export type ProductAvailability = 'available' | 'sold_out' | 'coming_soon';

export type GrowingMethod = 'rain_fed' | 'irrigated' | 'organic_confirmed';

export type DeliveryOptionKey = 'pickup' | 'market' | 'deliver';

export type OrderStatus =
  | 'new'
  | 'accepted'
  | 'ready'
  | 'delivered'
  | 'completed'
  | 'declined'
  | 'cancelled';

export interface ProductHealthDisclosure {
  cropRecordId?: string;
  scanId?: string;
  lastScanDate?: string;
  lastScanProblem?: string;
  treatedProblem?: string;
  treatedDate?: string;
  waitingPeriodSafeDate?: string | null;
  hasWaitingPeriodWarning?: boolean;
  showOnProductPage: boolean;
}

export interface ShopProduct {
  id: string;
  ownerId: string;
  shopName: string;
  name: string;
  category: ProductCategory;
  quantityAvailable: number;
  unit: ProductUnit;
  pricePerUnitNaira: number;
  minOrderQuantity: number;
  harvestDate: string;
  grade: ProductGrade;
  photos: string[]; // compressed data URLs, max 4, under 1 MB each
  growingMethod: GrowingMethod;
  organicConfirmed: boolean;
  storageNote: string;
  deliveryOptions: DeliveryOptionKey[];
  deliveryAreas: string;
  deliveryFeeNaira: number | null;
  availability: ProductAvailability;
  health?: ProductHealthDisclosure;
  isSample?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  unit: ProductUnit;
  quantity: number;
  unitPriceNaira: number;
}

export interface BuyerRating {
  stars: number; // 1 to 5
  note: string;
  ratedAt: string;
}

export interface CounterOffer {
  quantity: number;
  unitPriceNaira: number;
  note: string;
  offeredAt: string;
}

export interface ShopOrder {
  id: string;
  ownerId: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  farmerPhone: string;
  items: OrderItem[];
  deliveryChoice: DeliveryOptionKey;
  deliveryFeeNaira: number;
  totalNaira: number;
  status: OrderStatus;
  notes?: string;
  counterOffer?: CounterOffer;
  buyerRating?: BuyerRating;
  stockDeducted?: boolean;
  farmRecordMoneyId?: string;
  isSample?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShopProfile {
  ownerId: string;
  shopName: string;
  farmerFirstName: string;
  state: string;
  lga: string;
  showLocation: boolean;
  aboutFarm: string;
  photoUrl: string;
  cropsGrown: string[];
  ratingAverage: number;
  reviewCount: number;
  phoneConfirmed: boolean;
  verifiedFarm: boolean; // only true when explicitly marked in sample data, never automatic
  updatedAt: string;
}

export interface BuyerReport {
  id: string;
  ownerId: string;
  buyerId: string;
  buyerName: string;
  reason: string;
  createdAt: string;
}

export interface BlockedBuyer {
  buyerId: string;
  buyerName: string;
  blockedAt: string;
}

export interface ProductFilter {
  ownerId?: string;
  category?: ProductCategory;
  availability?: ProductAvailability;
  includeSample?: boolean;
}

export interface OrderFilter {
  ownerId?: string;
  buyerId?: string;
  status?: OrderStatus;
  includeSample?: boolean;
}

function makeId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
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

// ---------- Shared Marketplace Products API ----------

export function listProducts(filter?: ProductFilter): ShopProduct[] {
  const all = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
  if (!Array.isArray(all)) return [];
  return all
    .filter((p) => {
      if (!p || typeof p.id !== 'string') return false;
      if (filter?.ownerId && p.ownerId !== filter.ownerId) return false;
      if (filter?.category && p.category !== filter.category) return false;
      if (filter?.availability && p.availability !== filter.availability) return false;
      if (filter?.includeSample === false && p.isSample) return false;
      return true;
    })
    .sort((a, b) => String(b.updatedAt || b.createdAt).localeCompare(String(a.updatedAt || a.createdAt)));
}

export type AddProductInput = Omit<ShopProduct, 'id' | 'createdAt' | 'updatedAt'>;

export function addProduct(input: AddProductInput): ShopProduct | null {
  if (!input.name.trim()) return null;
  if (!Number.isFinite(input.pricePerUnitNaira) || input.pricePerUnitNaira <= 0) return null;
  if (!input.grade || !PRODUCT_GRADES.includes(input.grade)) return null;

  const qty = Math.max(0, Number(input.quantityAvailable) || 0);
  const minQty = Math.max(1, Number(input.minOrderQuantity) || 1);
  const organicConfirmed = Boolean(input.organicConfirmed && input.growingMethod === 'organic_confirmed');
  const now = new Date().toISOString();

  const product: ShopProduct = {
    ...input,
    id: makeId('prd'),
    name: input.name.trim(),
    shopName: input.shopName.trim(),
    quantityAvailable: qty,
    pricePerUnitNaira: Math.round(input.pricePerUnitNaira),
    minOrderQuantity: minQty,
    photos: (input.photos || []).slice(0, MAX_PRODUCT_PHOTOS),
    growingMethod: organicConfirmed ? 'organic_confirmed' : input.growingMethod === 'organic_confirmed' ? 'rain_fed' : input.growingMethod,
    organicConfirmed,
    storageNote: (input.storageNote || '').trim(),
    deliveryAreas: (input.deliveryAreas || '').trim(),
    deliveryFeeNaira:
      input.deliveryFeeNaira != null && Number.isFinite(input.deliveryFeeNaira) && input.deliveryFeeNaira >= 0
        ? Math.round(input.deliveryFeeNaira)
        : null,
    availability: qty <= 0 && input.availability === 'available' ? 'sold_out' : input.availability,
    createdAt: now,
    updatedAt: now,
  };

  const all = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
  const next = [product, ...(Array.isArray(all) ? all : [])];
  if (!writeJson(PRODUCTS_KEY, next)) return null;
  return product;
}

export function updateProduct(
  id: string,
  patch: Partial<Omit<ShopProduct, 'id' | 'ownerId' | 'createdAt'>>,
): ShopProduct | null {
  const all = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
  if (!Array.isArray(all)) return null;
  const idx = all.findIndex((p) => p.id === id);
  if (idx === -1) return null;

  const existing = all[idx];
  const nextQty =
    patch.quantityAvailable !== undefined
      ? Math.max(0, Number(patch.quantityAvailable) || 0)
      : existing.quantityAvailable;

  let nextAvailability = patch.availability ?? existing.availability;
  if (nextQty <= 0 && nextAvailability === 'available') {
    nextAvailability = 'sold_out';
  }

  const nextMethod = patch.growingMethod ?? existing.growingMethod;
  const nextOrganic =
    patch.organicConfirmed !== undefined ? patch.organicConfirmed : existing.organicConfirmed;
  const safeOrganic = Boolean(nextOrganic && nextMethod === 'organic_confirmed');

  const updated: ShopProduct = {
    ...existing,
    ...patch,
    quantityAvailable: nextQty,
    pricePerUnitNaira:
      patch.pricePerUnitNaira !== undefined && Number.isFinite(patch.pricePerUnitNaira)
        ? Math.max(1, Math.round(patch.pricePerUnitNaira))
        : existing.pricePerUnitNaira,
    minOrderQuantity:
      patch.minOrderQuantity !== undefined
        ? Math.max(1, Number(patch.minOrderQuantity) || 1)
        : existing.minOrderQuantity,
    photos: patch.photos ? patch.photos.slice(0, MAX_PRODUCT_PHOTOS) : existing.photos,
    growingMethod: safeOrganic
      ? 'organic_confirmed'
      : nextMethod === 'organic_confirmed'
        ? 'rain_fed'
        : nextMethod,
    organicConfirmed: safeOrganic,
    availability: nextAvailability,
    updatedAt: new Date().toISOString(),
  };

  all[idx] = updated;
  if (!writeJson(PRODUCTS_KEY, all)) return null;
  return updated;
}

export function deleteProduct(id: string): boolean {
  const all = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
  if (!Array.isArray(all)) return false;
  const next = all.filter((p) => p.id !== id);
  if (next.length === all.length) return false;
  return writeJson(PRODUCTS_KEY, next);
}

// ---------- Shared Marketplace Orders API ----------

export function listOrders(filter?: OrderFilter): ShopOrder[] {
  const all = readJson<ShopOrder[]>(ORDERS_KEY, []);
  if (!Array.isArray(all)) return [];
  return all
    .filter((o) => {
      if (!o || typeof o.id !== 'string') return false;
      if (filter?.ownerId && o.ownerId !== filter.ownerId) return false;
      if (filter?.buyerId && o.buyerId !== filter.buyerId) return false;
      if (filter?.status && o.status !== filter.status) return false;
      if (filter?.includeSample === false && o.isSample) return false;
      return true;
    })
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export type CreateOrderInput = {
  ownerId: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  farmerPhone: string;
  items: OrderItem[];
  deliveryChoice: DeliveryOptionKey;
  deliveryFeeNaira?: number;
  notes?: string;
  isSample?: boolean;
};

export function createOrder(input: CreateOrderInput): ShopOrder | null {
  if (!input.ownerId || !input.buyerName.trim() || !Array.isArray(input.items) || input.items.length === 0) {
    return null;
  }
  const itemsSubtotal = input.items.reduce(
    (sum, item) => sum + Math.max(0, item.quantity) * Math.max(0, item.unitPriceNaira),
    0,
  );
  const fee =
    input.deliveryChoice === 'deliver' && input.deliveryFeeNaira && input.deliveryFeeNaira > 0
      ? Math.round(input.deliveryFeeNaira)
      : 0;
  const now = new Date().toISOString();

  const order: ShopOrder = {
    id: makeId('ord'),
    ownerId: input.ownerId,
    buyerId: input.buyerId || makeId('buy'),
    buyerName: input.buyerName.trim(),
    buyerPhone: input.buyerPhone.trim(),
    farmerPhone: input.farmerPhone.trim(),
    items: input.items.map((it) => ({
      ...it,
      quantity: Math.max(1, Number(it.quantity) || 1),
      unitPriceNaira: Math.max(0, Math.round(it.unitPriceNaira)),
    })),
    deliveryChoice: input.deliveryChoice,
    deliveryFeeNaira: fee,
    totalNaira: Math.round(itemsSubtotal + fee),
    status: 'new',
    notes: input.notes?.trim() || '',
    stockDeducted: false,
    isSample: Boolean(input.isSample),
    createdAt: now,
    updatedAt: now,
  };

  const all = readJson<ShopOrder[]>(ORDERS_KEY, []);
  const next = [order, ...(Array.isArray(all) ? all : [])];
  if (!writeJson(ORDERS_KEY, next)) return null;
  return order;
}

function deductOrderStockOnce(order: ShopOrder): boolean {
  if (order.stockDeducted) return true;
  for (const item of order.items) {
    const products = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
    const target = products.find((p) => p.id === item.productId);
    if (!target) continue;
    const nextQty = Math.max(0, Math.round((target.quantityAvailable - item.quantity) * 1000) / 1000);
    updateProduct(target.id, {
      quantityAvailable: nextQty,
      availability: nextQty <= 0 ? 'sold_out' : target.availability,
    });
  }
  return true;
}

export interface OrderStatusUpdateOptions {
  counterOffer?: CounterOffer;
  notes?: string;
}

export function updateOrderStatus(
  orderId: string,
  nextStatus: OrderStatus,
  options?: OrderStatusUpdateOptions,
): ShopOrder | null {
  const all = readJson<ShopOrder[]>(ORDERS_KEY, []);
  if (!Array.isArray(all)) return null;
  const idx = all.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;

  const existing = all[idx];
  let stockDeducted = Boolean(existing.stockDeducted);
  let farmRecordMoneyId = existing.farmRecordMoneyId;
  let nextItems = existing.items;
  let nextTotal = existing.totalNaira;

  if (options?.counterOffer) {
    const co = options.counterOffer;
    if (existing.items.length > 0 && co.quantity > 0 && co.unitPriceNaira > 0) {
      nextItems = existing.items.map((item, i) =>
        i === 0
          ? { ...item, quantity: co.quantity, unitPriceNaira: Math.round(co.unitPriceNaira) }
          : item,
      );
      const subtotal = nextItems.reduce(
        (sum, it) => sum + it.quantity * it.unitPriceNaira,
        0,
      );
      nextTotal = Math.round(subtotal + (existing.deliveryFeeNaira || 0));
    }
  }

  // Stock goes down automatically when an order is accepted (or completed if somehow skipped)
  if ((nextStatus === 'accepted' || nextStatus === 'completed') && !stockDeducted) {
    deductOrderStockOnce({ ...existing, items: nextItems });
    stockDeducted = true;
  }

  // Completed real order saves income into Farm Records once (never duplicates)
  if (nextStatus === 'completed' && !farmRecordMoneyId && !existing.isSample) {
    const cropLabel = nextItems.map((it) => it.productName).join(', ');
    const moneyRes = addFarmMoneyEntry(existing.ownerId, {
      kind: 'in',
      date: new Date().toISOString().slice(0, 10),
      category: 'crop_sale',
      crop: cropLabel || 'Harvest sale',
      amountNaira: nextTotal,
      notes: `My Shop order (${existing.buyerName})`,
    });
    if (moneyRes.ok) {
      farmRecordMoneyId = moneyRes.data.id;
    }
  }

  const updated: ShopOrder = {
    ...existing,
    items: nextItems,
    totalNaira: nextTotal,
    status: nextStatus,
    notes: options?.notes !== undefined ? options.notes : existing.notes,
    counterOffer: options?.counterOffer ?? existing.counterOffer,
    stockDeducted,
    farmRecordMoneyId,
    updatedAt: new Date().toISOString(),
  };

  all[idx] = updated;
  if (!writeJson(ORDERS_KEY, all)) return null;
  return updated;
}

export function rateBuyer(orderId: string, stars: number, note: string): ShopOrder | null {
  const all = readJson<ShopOrder[]>(ORDERS_KEY, []);
  if (!Array.isArray(all)) return null;
  const idx = all.findIndex((o) => o.id === orderId);
  if (idx === -1) return null;

  const clamped = Math.min(5, Math.max(1, Math.round(stars)));
  const updated: ShopOrder = {
    ...all[idx],
    buyerRating: {
      stars: clamped,
      note: note.trim().slice(0, 300),
      ratedAt: new Date().toISOString(),
    },
    updatedAt: new Date().toISOString(),
  };
  all[idx] = updated;
  if (!writeJson(ORDERS_KEY, all)) return null;
  return updated;
}

export function isPhoneVisible(status: OrderStatus): boolean {
  return status === 'accepted' || status === 'ready' || status === 'delivered' || status === 'completed';
}

export function formatWhatsAppUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, '');
  const intl =
    digits.startsWith('234')
      ? digits
      : digits.startsWith('0') && digits.length === 11
        ? `234${digits.slice(1)}`
        : digits;
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

// ---------- Shop Profile ----------

export function loadShopProfile(
  ownerId: string,
  fallback?: { fullName?: string; state?: string; phoneConfirmed?: boolean },
): ShopProfile {
  const existing = readJson<ShopProfile | null>(`${SHOP_PROFILE_PREFIX}${ownerId}`, null);
  if (existing && typeof existing === 'object') {
    return existing;
  }
  const firstName = (fallback?.fullName || '').trim().split(/\s+/)[0] || '';
  return {
    ownerId,
    shopName: firstName ? `${firstName}’s Farm Shop` : 'My Farm Shop',
    farmerFirstName: firstName,
    state: fallback?.state || '',
    lga: '',
    showLocation: false,
    aboutFarm: '',
    photoUrl: '',
    cropsGrown: [],
    ratingAverage: 0,
    reviewCount: 0,
    phoneConfirmed: Boolean(fallback?.phoneConfirmed),
    verifiedFarm: false, // Never automatic
    updatedAt: new Date().toISOString(),
  };
}

export function saveShopProfile(profile: ShopProfile): boolean {
  return writeJson(`${SHOP_PROFILE_PREFIX}${profile.ownerId}`, {
    ...profile,
    shopName: profile.shopName.trim(),
    farmerFirstName: profile.farmerFirstName.trim(),
    state: profile.state.trim(),
    lga: profile.lga.trim(),
    aboutFarm: profile.aboutFarm.trim(),
    updatedAt: new Date().toISOString(),
  });
}

// ---------- Safety: Report & Block buyers ----------

export function listReports(ownerId: string): BuyerReport[] {
  const raw = readJson<BuyerReport[]>(`${REPORTS_PREFIX}${ownerId}`, []);
  return Array.isArray(raw) ? raw : [];
}

export function reportBuyer(
  ownerId: string,
  buyerId: string,
  buyerName: string,
  reason: string,
): BuyerReport | null {
  if (!ownerId || !buyerName.trim() || !reason.trim()) return null;
  const entry: BuyerReport = {
    id: makeId('rpt'),
    ownerId,
    buyerId,
    buyerName: buyerName.trim(),
    reason: reason.trim().slice(0, 400),
    createdAt: new Date().toISOString(),
  };
  const current = listReports(ownerId);
  if (!writeJson(`${REPORTS_PREFIX}${ownerId}`, [entry, ...current])) return null;
  return entry;
}

export function listBlockedBuyers(ownerId: string): BlockedBuyer[] {
  const raw = readJson<BlockedBuyer[]>(`${BLOCKED_PREFIX}${ownerId}`, []);
  return Array.isArray(raw) ? raw : [];
}

export function blockBuyer(ownerId: string, buyerId: string, buyerName: string): boolean {
  const current = listBlockedBuyers(ownerId);
  if (current.some((b) => b.buyerId === buyerId)) return true;
  const next: BlockedBuyer[] = [
    { buyerId, buyerName: buyerName.trim(), blockedAt: new Date().toISOString() },
    ...current,
  ];
  return writeJson(`${BLOCKED_PREFIX}${ownerId}`, next);
}

export function isBuyerBlocked(ownerId: string, buyerId: string): boolean {
  return listBlockedBuyers(ownerId).some((b) => b.buyerId === buyerId);
}

// ---------- Crop Health & Waiting Period Evaluation ----------

export interface WaitingPeriodCheck {
  hasWaitingPeriod: boolean;
  latestSafeDate: string | null;
  hasUnknownWaitingPeriod: boolean;
  isSafeDate: boolean; // true only when harvestDate >= latestSafeDate
  isTooEarly: boolean; // true when harvestDate < latestSafeDate
}

export function evaluateHarvestWaitingPeriod(
  cropRecord: CropRecord | null,
  harvestDate: string,
): WaitingPeriodCheck {
  if (!cropRecord) {
    return {
      hasWaitingPeriod: false,
      latestSafeDate: null,
      hasUnknownWaitingPeriod: false,
      isSafeDate: false,
      isTooEarly: false,
    };
  }
  const restriction = getActiveHarvestRestriction(cropRecord);
  if (!restriction.latestSafeDate) {
    return {
      hasWaitingPeriod: false,
      latestSafeDate: null,
      hasUnknownWaitingPeriod: restriction.hasUnknownWaitingPeriod,
      isSafeDate: false,
      isTooEarly: false,
    };
  }
  const hd = (harvestDate || '').trim();
  const isTooEarly = Boolean(hd && hd < restriction.latestSafeDate);
  const isSafeDate = Boolean(hd && hd >= restriction.latestSafeDate);
  return {
    hasWaitingPeriod: true,
    latestSafeDate: restriction.latestSafeDate,
    hasUnknownWaitingPeriod: restriction.hasUnknownWaitingPeriod,
    isSafeDate,
    isTooEarly,
  };
}

export function findHealthContextForProduct(
  ownerId: string,
  cropName: string,
  cropRecordId?: string,
): {
  cropRecord: CropRecord | null;
  lastScan: StoredScanRecord | null;
  treatedProblem: string;
  treatedDate: string;
} {
  const records = listCropRecords(ownerId);
  const scans = listStoredScans(ownerId);
  const norm = cropName.trim().toLowerCase();

  let cropRecord: CropRecord | null = null;
  if (cropRecordId) {
    cropRecord = records.find((r) => r.id === cropRecordId) ?? null;
  }
  if (!cropRecord && norm) {
    cropRecord =
      records.find((r) => r.crop.toLowerCase().includes(norm) || norm.includes(r.crop.toLowerCase())) ??
      null;
  }

  let lastScan: StoredScanRecord | null = null;
  if (cropRecord && cropRecord.linkedScanIds?.length) {
    lastScan = scans.find((s) => cropRecord!.linkedScanIds.includes(s.id)) ?? null;
  }
  if (!lastScan && norm) {
    lastScan =
      scans.find(
        (s) =>
          s.crop.toLowerCase().includes(norm) ||
          norm.includes(s.crop.toLowerCase()) ||
          s.cropSelected.toLowerCase().includes(norm),
      ) ?? null;
  }

  const latestTreatment = cropRecord?.treatments?.[0];
  const treatedProblem =
    lastScan?.treated?.notes ||
    (lastScan && lastScan.problemType !== 'healthy' ? lastScan.problem : '') ||
    latestTreatment?.notes ||
    latestTreatment?.activeIngredient ||
    '';
  const treatedDate = latestTreatment?.date || lastScan?.treated?.date || '';

  return {
    cropRecord,
    lastScan,
    treatedProblem,
    treatedDate,
  };
}

// ---------- Photo Compression (under 1 MB each) ----------

export async function compressShopPhoto(file: File): Promise<{ dataUrl: string; bytes: number }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Read failed'));
    reader.readAsDataURL(file);
  });

  if (typeof Image === 'undefined' || typeof document === 'undefined') {
    return { dataUrl, bytes: file.size };
  }

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Image load failed'));
    el.src = dataUrl;
  });

  const maxSide = 1024;
  let { width, height } = img;
  if (width > maxSide || height > maxSide) {
    const scale = maxSide / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { dataUrl, bytes: file.size };
  ctx.drawImage(img, 0, 0, width, height);

  let quality = 0.78;
  let output = canvas.toDataURL('image/jpeg', quality);
  let bytes = Math.round((output.length * 3) / 4);

  while (bytes > MAX_PRODUCT_PHOTO_BYTES && quality > 0.3) {
    quality -= 0.12;
    output = canvas.toDataURL('image/jpeg', quality);
    bytes = Math.round((output.length * 3) / 4);
  }

  return { dataUrl: output, bytes };
}

// ---------- Sample Data (clearly labelled, deletable in one tap) ----------

export function hasSampleMarketplaceData(ownerId: string): boolean {
  const products = listProducts({ ownerId });
  const orders = listOrders({ ownerId });
  return products.some((p) => p.isSample) || orders.some((o) => o.isSample);
}

export function maybeSeedInitialSampleData(ownerId: string, shopName: string, farmerPhone: string): void {
  if (!ownerId) return;
  try {
    if (window.localStorage.getItem(`${SAMPLE_INIT_PREFIX}${ownerId}`)) return;
    window.localStorage.setItem(`${SAMPLE_INIT_PREFIX}${ownerId}`, '1');
  } catch {
    return;
  }
  const existingProducts = listProducts({ ownerId });
  const existingOrders = listOrders({ ownerId });
  if (existingProducts.length > 0 || existingOrders.length > 0) return;
  seedSampleMarketplaceData(ownerId, shopName, farmerPhone);
}

export function seedSampleMarketplaceData(ownerId: string, shopName: string, farmerPhone: string): void {
  const today = new Date().toISOString().slice(0, 10);
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);

  const maize = addProduct({
    ownerId,
    shopName: shopName || 'Sample Farm Shop',
    name: 'Dry White Maize (Clean)',
    category: 'grains',
    quantityAvailable: 25,
    unit: 'bag_100kg',
    pricePerUnitNaira: 68000,
    minOrderQuantity: 2,
    harvestDate: today,
    grade: 'A',
    photos: [],
    growingMethod: 'rain_fed',
    organicConfirmed: false,
    storageNote: 'Sun-dried on tarpaulin and packed in airtight bags. Keeps well if stored dry.',
    deliveryOptions: ['pickup', 'market', 'deliver'],
    deliveryAreas: 'Akinyele, Bodija Market, Ibadan',
    deliveryFeeNaira: 4500,
    availability: 'available',
    health: {
      lastScanDate: today,
      lastScanProblem: 'Minor leaf spot treated earlier',
      treatedProblem: 'Leaf spot',
      waitingPeriodSafeDate: today,
      showOnProductPage: true,
    },
    isSample: true,
  });

  addProduct({
    ownerId,
    shopName: shopName || 'Sample Farm Shop',
    name: 'Fresh Red Tomatoes',
    category: 'vegetables',
    quantityAvailable: 14,
    unit: 'basket',
    pricePerUnitNaira: 29000,
    minOrderQuantity: 1,
    harvestDate: nextWeek,
    grade: 'B',
    photos: [],
    growingMethod: 'irrigated',
    organicConfirmed: false,
    storageNote: 'Best picked firm and carried in plastic crates. Lasts 3 to 4 days in shade.',
    deliveryOptions: ['pickup', 'market'],
    deliveryAreas: '',
    deliveryFeeNaira: null,
    availability: 'coming_soon',
    isSample: true,
  });

  if (maize) {
    createOrder({
      ownerId,
      buyerId: 'sample_buyer_1',
      buyerName: 'Amina Bello (Sample Buyer)',
      buyerPhone: '08030001122',
      farmerPhone: farmerPhone || '08020003344',
      items: [
        {
          productId: maize.id,
          productName: maize.name,
          unit: maize.unit,
          quantity: 3,
          unitPriceNaira: maize.pricePerUnitNaira,
        },
      ],
      deliveryChoice: 'market',
      notes: 'Can meet at Bodija Market Saturday morning.',
      isSample: true,
    });
  }
}

export function deleteSampleMarketplaceData(ownerId: string): {
  removedProducts: number;
  removedOrders: number;
} {
  const allProducts = readJson<ShopProduct[]>(PRODUCTS_KEY, []);
  const nextProducts = (Array.isArray(allProducts) ? allProducts : []).filter(
    (p) => !(p.ownerId === ownerId && p.isSample),
  );
  const removedProducts = (Array.isArray(allProducts) ? allProducts.length : 0) - nextProducts.length;
  writeJson(PRODUCTS_KEY, nextProducts);

  const allOrders = readJson<ShopOrder[]>(ORDERS_KEY, []);
  const nextOrders = (Array.isArray(allOrders) ? allOrders : []).filter(
    (o) => !(o.ownerId === ownerId && o.isSample),
  );
  const removedOrders = (Array.isArray(allOrders) ? allOrders.length : 0) - nextOrders.length;
  writeJson(ORDERS_KEY, nextOrders);

  return { removedProducts, removedOrders };
}

export function formatNaira(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₦${new Intl.NumberFormat('en-NG').format(safe)}`;
}

export function speakShopText(text: string, lang: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const map: Record<string, string> = {
      en: 'en-NG',
      yo: 'yo-NG',
      ig: 'ig-NG',
      ha: 'ha-NG',
    };
    utter.lang = map[lang] || 'en-NG';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore unsupported browsers
  }
}
