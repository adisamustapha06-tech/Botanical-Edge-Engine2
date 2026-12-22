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
  welcomeFarm: '/src/assets/images/bee_welcome_farm_1797756460708.jpg',
  marketProduce: '/src/assets/images/bee_market_produce_1797756462664.jpg',
};
