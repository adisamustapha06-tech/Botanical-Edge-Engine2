export const FREE_CROP_RECORD_LIMIT = 150;
export const CROP_RECORD_WARN_LOW = 20;
export const CROP_RECORD_WARN_URGENT = 5;

export type ActivityType =
  | 'land_prep'
  | 'planting'
  | 'weeding'
  | 'watering'
  | 'fertilizer'
  | 'pruning'
  | 'other';

export const ACTIVITY_TYPES: ActivityType[] = [
  'land_prep',
  'planting',
  'weeding',
  'watering',
  'fertilizer',
  'pruning',
  'other',
];

export type WaterSource = 'rain' | 'well' | 'borehole' | 'river';

export const WATER_SOURCES: WaterSource[] = ['rain', 'well', 'borehole', 'river'];

export type SoilType = 'loam' | 'clay' | 'sandy' | 'silt' | 'mixed' | 'unknown';

export const SOIL_TYPES: SoilType[] = ['loam', 'clay', 'sandy', 'silt', 'mixed', 'unknown'];

export type CropStage =
  | 'land_prep'
  | 'planted'
  | 'seedling'
  | 'vegetative'
  | 'flowering'
  | 'fruiting'
  | 'ready'
  | 'harvested';

export const CROP_STAGES: CropStage[] = [
  'land_prep',
  'planted',
  'seedling',
  'vegetative',
  'flowering',
  'fruiting',
  'ready',
  'harvested',
];

export type TreatmentMethod =
  | 'spray'
  | 'broadcast'
  | 'side_dress'
  | 'ring'
  | 'foliar'
  | 'drench'
  | 'other';

export const TREATMENT_METHODS: TreatmentMethod[] = [
  'spray',
  'broadcast',
  'side_dress',
  'ring',
  'foliar',
  'drench',
  'other',
];

export type TreatmentResult = 'recovered' | 'improving' | 'not_improving';

export const TREATMENT_RESULTS: TreatmentResult[] = [
  'recovered',
  'improving',
  'not_improving',
];

export type QualityGrade = 'grade_a' | 'grade_b' | 'grade_c' | 'mixed';

export const QUALITY_GRADES: QualityGrade[] = ['grade_a', 'grade_b', 'grade_c', 'mixed'];

export const AMOUNT_UNITS = ['g', 'kg', 'ml', 'L', 'caps', 'bags', 'sachets'] as const;
export const HARVEST_UNITS = ['kg', 'bags', 'baskets', 'crates', 'tonnes', 'tubers', 'bunches'] as const;

export interface HarvestHandoverPayload {
  cropRecordId: string;
  crop: string;
  variety?: string;
  farmName: string;
  sector: string;
  plantingDate: string;
  harvestDate?: string;
  quantity?: string;
  unit?: string;
  qualityGrade?: QualityGrade;
  losses?: string;
}
