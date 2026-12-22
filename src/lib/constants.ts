export type Language = 'en' | 'yo' | 'ig' | 'ha';

export type AccountRole = 'farmer' | 'buyer';

export type BuyerType =
  | 'market_trader'
  | 'aggregator'
  | 'processor'
  | 'cooperative'
  | 'feed_mill'
  | 'exporter'
  | 'warehouse'
  | 'institution';

export const LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: 'en', label: 'EN', nativeName: 'English' },
  { code: 'yo', label: 'YO', nativeName: 'Yorùbá' },
  { code: 'ig', label: 'IG', nativeName: 'Igbo' },
  { code: 'ha', label: 'HA', nativeName: 'Hausa' },
];

export const BUYER_TYPES: BuyerType[] = [
  'market_trader',
  'aggregator',
  'processor',
  'cooperative',
  'feed_mill',
  'exporter',
  'warehouse',
  'institution',
];

export const NIGERIAN_STATES: string[] = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT (Abuja)',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

export const COMMON_CROPS: string[] = [
  'Maize',
  'Rice',
  'Cassava',
  'Yam',
  'Sorghum',
  'Millet',
  'Beans',
  'Soybeans',
  'Groundnut',
  'Tomatoes',
  'Peppers',
  'Cocoa',
  'Palm Oil',
  'Sesame',
  'Ginger',
  'Onions',
  'Plantain',
];

export const IMAGES = {
  welcomeFarm: '/images/hero-farmer.jpg',
  marketProduce: '/images/market-produce.jpg',
  scanCrop: '/images/scan-crop.jpg',
  mixQuantity: '/images/mix-quantity.jpg',
  farmField: '/images/farm-field.jpg',
  cropRecord: '/images/crop-record.jpg',
  cropMaize: '/images/crop-maize.jpg',
  cropTubers: '/images/crop-tubers.jpg',
  sampleMaize: '/images/sample-maize.jpg',
  sampleTomato: '/images/sample-tomato.jpg',
  sampleCocoa: '/images/sample-cocoa.jpg',
};

export const PUBLIC_IMAGE_FILES: string[] = [
  '/images/hero-farmer.jpg',
  '/images/market-produce.jpg',
  '/images/scan-crop.jpg',
  '/images/mix-quantity.jpg',
  '/images/farm-field.jpg',
  '/images/crop-record.jpg',
  '/images/crop-maize.jpg',
  '/images/crop-tubers.jpg',
  '/images/sample-maize.jpg',
  '/images/sample-tomato.jpg',
  '/images/sample-cocoa.jpg',
];

export const FEATURE_PHOTOS: Record<string, string> = {
  scan: IMAGES.scanCrop,
  mix: IMAGES.mixQuantity,
  sell: IMAGES.marketProduce,
  history: IMAGES.sampleMaize,
  crop_record: IMAGES.cropRecord,
  farm_records: IMAGES.farmField,
  voice: IMAGES.welcomeFarm,
  codex: IMAGES.sampleTomato,
  farm_map: IMAGES.farmField,
  browse_harvests: IMAGES.marketProduce,
  post_buy_request: IMAGES.cropRecord,
  my_buy_requests: IMAGES.cropMaize,
  my_orders: IMAGES.cropTubers,
  profile: IMAGES.welcomeFarm,
};

export const CROP_PHOTOS: Record<string, string> = {
  auto: IMAGES.marketProduce,
  maize: IMAGES.cropMaize,
  cassava: IMAGES.cropTubers,
  tomato: IMAGES.sampleTomato,
  pepper: IMAGES.cropRecord,
  yam: IMAGES.cropTubers,
  rice: IMAGES.cropMaize,
  cocoa: IMAGES.sampleCocoa,
  plantain: IMAGES.farmField,
  other: IMAGES.marketProduce,
};

export const CATEGORY_PHOTOS: Record<string, string> = {
  grains: IMAGES.cropMaize,
  tubers: IMAGES.cropTubers,
  vegetables: IMAGES.cropRecord,
  fruits: IMAGES.marketProduce,
  legumes: IMAGES.marketProduce,
  cash_crops: IMAGES.sampleCocoa,
  spices_herbs: IMAGES.sampleTomato,
  other: IMAGES.farmField,
};

