export const FREE_FARM_RECORD_LIMIT = 150;
export const FARM_RECORD_WARN_LOW = 20;
export const FARM_RECORD_WARN_URGENT = 5;

export const LOW_STOCK_THRESHOLD_RATIO = 0.25;
export const EXPIRY_SOON_DAYS = 30;
export const SERVICE_DUE_SOON_DAYS = 14;

export type LandType = 'owned' | 'rented' | 'family' | 'shared';
export const LAND_TYPES: LandType[] = ['owned', 'rented', 'family', 'shared'];

export type InputCategory = 'seed' | 'fertilizer' | 'chemical' | 'tool' | 'fuel' | 'other';
export const INPUT_CATEGORIES: InputCategory[] = [
  'seed',
  'fertilizer',
  'chemical',
  'tool',
  'fuel',
  'other',
];

export type MoneyKind = 'in' | 'out';

export type MoneyCategory =
  | 'crop_sale'
  | 'other_income'
  | 'seed'
  | 'fertilizer'
  | 'chemical'
  | 'labour'
  | 'fuel_transport'
  | 'rent_fees'
  | 'equipment'
  | 'other_expense';

export const MONEY_CATEGORIES_IN: MoneyCategory[] = ['crop_sale', 'other_income'];
export const MONEY_CATEGORIES_OUT: MoneyCategory[] = [
  'seed',
  'fertilizer',
  'chemical',
  'labour',
  'fuel_transport',
  'rent_fees',
  'equipment',
  'other_expense',
];

export type EquipmentCondition = 'good' | 'fair' | 'needs_repair';
export const EQUIPMENT_CONDITIONS: EquipmentCondition[] = ['good', 'fair', 'needs_repair'];

export type FarmEventType = 'rainfall' | 'drought' | 'flood' | 'pests' | 'other';
export const FARM_EVENT_TYPES: FarmEventType[] = ['rainfall', 'drought', 'flood', 'pests', 'other'];

export type FastTemplateKey = 'bought_fertilizer' | 'paid_worker' | 'sold_crop';
