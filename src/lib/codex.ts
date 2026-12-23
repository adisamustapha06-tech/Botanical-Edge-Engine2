import type { Language } from './constants';
import { CODEX_ENTRY_I18N, CODEX_UI } from './codexTranslations';

export type CodexCrop =
  | 'maize'
  | 'rice'
  | 'cassava'
  | 'yam'
  | 'plantain'
  | 'tomato'
  | 'pepper'
  | 'cocoa';

export type CodexProblemType = 'disease' | 'pest' | 'nutrient' | 'water_weather';

export type CodexSymptomId =
  | 'yellow_leaves'
  | 'spots_leaves'
  | 'holes_leaves'
  | 'white_powder'
  | 'wilting'
  | 'rotting_roots'
  | 'curled_leaves'
  | 'small_fruits';

export interface CodexEntry {
  id: string;
  crop: CodexCrop;
  name: string;
  type: CodexProblemType;
  symptoms: string;
  symptomsShort: string;
  symptomTags: CodexSymptomId[];
  searchKeywords: string[];
  likelyCause: string;
  firstSteps: string[];
  whatNotToDo: string[];
  prevention: string[];
  askOfficer: string;
  productTypes: string[];
  statusLabel: 'Draft: needs expert review';
}

export interface CodexSearchOptions {
  language?: Language;
  type?: CodexProblemType | 'all';
  symptom?: CodexSymptomId | null;
  limit?: number;
}

export const CODEX_CROPS: CodexCrop[] = [
  'maize',
  'rice',
  'cassava',
  'yam',
  'plantain',
  'tomato',
  'pepper',
  'cocoa',
];

export const CODEX_SYMPTOMS: CodexSymptomId[] = [
  'yellow_leaves',
  'spots_leaves',
  'holes_leaves',
  'white_powder',
  'wilting',
  'rotting_roots',
  'curled_leaves',
  'small_fruits',
];

/**
 * Verified crop photos present in /public/images/.
 * Crops without a verified photo (rice, plantain) intentionally stay undefined
 * so AppPhoto shows its clean light-green icon fallback.
 */
export const CODEX_CROP_IMAGE_MAP: Partial<Record<CodexCrop, string>> = {
  maize: '/images/crop-maize.jpg',
  cassava: '/images/crop-tubers.jpg',
  yam: '/images/crop-tubers.jpg',
  tomato: '/images/sample-tomato.jpg',
  pepper: '/images/crop-record.jpg',
  cocoa: '/images/sample-cocoa.jpg',
};

/**
 * Verified problem-specific photos present in /public/images/.
 * Only entries with a matching verified image are listed here; all others
 * intentionally render the clean AppPhoto icon fallback.
 */
export const CODEX_ENTRY_IMAGE_MAP: Partial<Record<string, string>> = {
  'maize-nitrogen-deficiency': '/images/sample-maize.jpg',
  'tomato-early-blight': '/images/sample-tomato.jpg',
};

const DRAFT_LABEL = 'Draft: needs expert review' as const;

/**
 * Editable offline Crop Problem Codex (40 entries: 5 per crop).
 * SAFETY RULE: Active ingredient names only. Never invent doses, brand names,
 * prices, or waiting periods. Always say "Follow the product label."
 */
export const CODEX_ENTRIES: CodexEntry[] = [
  // ==================== MAIZE (5) ====================
  {
    id: 'maize-fall-armyworm',
    crop: 'maize',
    name: 'Fall armyworm',
    type: 'pest',
    symptoms:
      'Ragged holes and window-pane patches on young central leaves (the whorl), with sawdust-like droppings inside the funnel. Heavy damage tears the growing tip.',
    symptomsShort: 'Holes in central leaves and sawdust-like droppings in the whorl.',
    symptomTags: ['holes_leaves'],
    searchKeywords: ['armyworm', 'caterpillar', 'worm', 'whorl', 'frass', 'holes', 'chewed leaves', 'eaten leaves'],
    likelyCause: 'Caterpillars (larvae) of the fall armyworm moth feeding inside the leaf funnel, especially during warm dry spells after early rains.',
    firstSteps: [
      'Walk the field in the early morning and open the central whorl of damaged plants.',
      'Hand-pick and crush visible caterpillars on small plots before they burrow deeper.',
      'Check how many plants out of 20 show fresh holes so you know if the attack is spreading.',
      'If many young plants are attacked, ask an extension officer before choosing a spray.',
    ],
    whatNotToDo: [
      'Do not spray the same insecticide repeatedly back to back.',
      'Do not spray in the hot midday sun or strong wind.',
      'Do not spray mixed chemicals without checking the product label.',
    ],
    prevention: [
      'Plant early with the first steady rains so maize grows past the most tender stage sooner.',
      'Intercrop maize with legumes such as cowpea or soybean to support natural enemies.',
      'Keep field edges free of grassy weeds and check seedlings twice a week.',
    ],
    askOfficer:
      'Ask an extension officer if fresh damage shows on many plants, if caterpillars survive a careful treatment, or before spraying near flowering or bees.',
    productTypes: ['emamectin benzoate', 'lambda-cyhalothrin', 'spinetoram', 'Bacillus thuringiensis (Bt)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'maize-nitrogen-deficiency',
    crop: 'maize',
    name: 'Nitrogen deficiency',
    type: 'nutrient',
    symptoms:
      'Older lower leaves turn pale yellow starting from the leaf tip and moving back in a V-shape along the middle vein. Plants look thin, pale, and shorter than normal.',
    symptomsShort: 'V-shaped yellowing starting from the tips of older lower leaves.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['yellow', 'yellowing', 'pale', 'nitrogen', 'fertilizer', 'stunted', 'v shape', 'poor soil'],
    likelyCause: 'Low nitrogen in the soil, heavy leaching from rain on sandy soil, waterlogging, or weeds competing for soil food.',
    firstSteps: [
      'Weed thoroughly around the maize rows so weeds do not steal nutrients.',
      'Check whether the soil is waterlogged and drain standing water first.',
      'Apply a nitrogen-rich top-dressing only onto moist soil, not on dry cracked earth.',
      'Recheck new leaf growth after rainfall or watering.',
    ],
    whatNotToDo: [
      'Do not scatter urea onto dry leaves or standing floodwater.',
      'Do not apply heavy fertilizer during a dry spell when roots cannot take it up.',
      'Do not assume yellowing is a disease and spray fungicide.',
    ],
    prevention: [
      'Rotate maize with cowpea, groundnut, or soybean to restore soil nitrogen.',
      'Add well-rotted manure or compost before planting.',
      'Split fertilizer applications so nutrients are available as the crop grows.',
    ],
    askOfficer:
      'Ask an extension officer for a soil check if yellowing continues after weeding and top-dressing, or if the whole field stays pale.',
    productTypes: ['urea', 'CAN (calcium ammonium nitrate)', 'NPK 15-15-15'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'maize-streak-virus',
    crop: 'maize',
    name: 'Maize streak virus',
    type: 'disease',
    symptoms:
      'Narrow broken white or yellow lines run parallel along the veins of young and older leaves. Plants infected early stay short and produce tiny or empty cobs.',
    symptomsShort: 'Broken white or yellow streaks running along leaf veins with stunted growth.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['streak', 'stripes', 'virus', 'leafhopper', 'stunted', 'small cob', 'white lines'],
    likelyCause: 'A plant virus spread from plant to plant by small jumping insects called leafhoppers.',
    firstSteps: [
      'Pull out and destroy severely stunted seedlings early so they do not spread the virus.',
      'Check grassy weeds around field borders where leafhoppers shelter.',
      'Focus care and soil nutrients on healthy plants nearby.',
    ],
    whatNotToDo: [
      'Do not spray fungicide—it cannot cure a virus.',
      'Do not leave infected stunted plants standing next to fresh young plantings.',
    ],
    prevention: [
      'Use streak-tolerant maize varieties recommended in your area.',
      'Plant early and clear grassy weeds around the farm boundary before sowing.',
      'Avoid planting young maize directly beside old infected maize.',
    ],
    askOfficer:
      'Ask an extension officer to confirm if many young plants show streaks and to recommend locally available streak-tolerant seed.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'maize-leaf-blight',
    crop: 'maize',
    name: 'Maize leaf blight',
    type: 'disease',
    symptoms:
      'Long grey-green to tan cigar-shaped spots appear first on lower leaves and may join together, drying whole leaves before cobs fill properly.',
    symptomsShort: 'Long brown or grey cigar-shaped spots drying the lower leaves.',
    symptomTags: ['spots_leaves'],
    searchKeywords: ['blight', 'brown spots', 'grey spots', 'lesion', 'fungus', 'dry leaves', 'cigar'],
    likelyCause: 'Leaf-blight fungi favoured by wet weather, morning dew, crowded plants, and maize residue left from the last season.',
    firstSteps: [
      'Walk the field to see if spots stay low on older leaves or climb near the cob leaf.',
      'Remove weeds that trap damp air between rows.',
      'Note the field sector so you avoid planting maize there again next season.',
    ],
    whatNotToDo: [
      'Do not harvest and leave heavily diseased stalks on top of the soil.',
      'Do not spray insecticide when the damage is a fungal leaf spot.',
    ],
    prevention: [
      'Rotate maize with non-cereal crops like beans, cassava, or yam.',
      'Use disease-tolerant seed and keep recommended spacing for airflow.',
      'Clear or bury infected crop remains after harvest.',
    ],
    askOfficer:
      'Ask an extension officer if spots reach the ear leaf before tasselling or spread rapidly across the whole plot.',
    productTypes: ['mancozeb', 'azoxystrobin', 'propiconazole'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'maize-stem-borer',
    crop: 'maize',
    name: 'Maize stem borer',
    type: 'pest',
    symptoms:
      'Rows of tiny pinholes across open leaves, dead dried central shoots (dead heart) in young plants, and small holes with frass bored into the lower stalk.',
    symptomsShort: 'Pinholes across leaves, dead central shoot, and bored holes on the stem.',
    symptomTags: ['holes_leaves', 'wilting'],
    searchKeywords: ['stem borer', 'borer', 'stalk', 'dead heart', 'pinholes', 'tunnel', 'hollow stem'],
    likelyCause: 'Caterpillars boring inside the maize stem, cutting off water and food flow to the upper plant.',
    firstSteps: [
      'Remove and destroy young plants that already show dead central hearts.',
      'Check leaf funnels and lower stalks for fresh bore holes and frass.',
      'Keep a healthy distance around older crop residues that hold sleeping borers.',
    ],
    whatNotToDo: [
      'Do not stack old unburned dry maize stalks next to new maize fields.',
      'Do not spray late when larvae are already deep inside thick stalks without advice.',
    ],
    prevention: [
      'Plant early and evenly across the block.',
      'Practice crop rotation and intercrop with legumes.',
      'Clear or compost dry maize stalks after harvest so borers cannot survive between seasons.',
    ],
    askOfficer:
      'Ask an extension officer if dead hearts keep appearing across the field or if stems break easily before harvest.',
    productTypes: ['lambda-cyhalothrin', 'cypermethrin', 'emamectin benzoate'],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== RICE (5) ====================
  {
    id: 'rice-blast',
    crop: 'rice',
    name: 'Rice blast',
    type: 'disease',
    symptoms:
      'Diamond- or eye-shaped spots with grey-white centres and dark brown borders appear on leaves. On older plants, the panicle neck may turn brown and snap, leaving empty heads.',
    symptomsShort: 'Diamond-shaped grey-centred spots on leaves; neck rot on panicles.',
    symptomTags: ['spots_leaves', 'small_fruits'],
    searchKeywords: ['blast', 'diamond', 'eye spot', 'neck blast', 'panicle', 'fungus', 'empty head'],
    likelyCause: 'A fungal disease spread by wind and rain splash, worsened by heavy nitrogen fertilizer, cool wet nights, and crowded planting.',
    firstSteps: [
      'Pause extra nitrogen top-dressing immediately if blast spots are active.',
      'Check whether water is standing consistently without drying out the field suddenly.',
      'Inspect panicle necks closely during heading for browning.',
    ],
    whatNotToDo: [
      'Do not apply excess urea to force recovery from blast.',
      'Do not save seed from badly infected panicles.',
    ],
    prevention: [
      'Choose blast-resistant rice varieties suited to your state.',
      'Avoid overly dense transplanting and balance nitrogen with potassium.',
      'Clean infected straw away from the next seedbed.',
    ],
    askOfficer:
      'Ask an extension officer urgently if spots move onto the panicle neck or spread quickly in the nursery.',
    productTypes: ['tricyclazole', 'azoxystrobin', 'mancozeb'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'rice-bacterial-blight',
    crop: 'rice',
    name: 'Bacterial leaf blight',
    type: 'disease',
    symptoms:
      'Yellow to straw-white wavy streaks start at the tip and edges of leaves, then dry out downward so leaves look scorched and curled along the margins.',
    symptomsShort: 'Wavy yellow-white streaks drying from leaf tips and margins.',
    symptomTags: ['yellow_leaves', 'spots_leaves'],
    searchKeywords: ['bacterial blight', 'leaf tip', 'wavy', 'scorched', 'dry edges', 'rice blight'],
    likelyCause: 'Bacteria entering leaves through wounds from wind, insects, or handling while plants are wet, especially after storms or floods.',
    firstSteps: [
      'Avoid walking through wet rice plots to prevent carrying bacteria on clothes and tools.',
      'Pause extra nitrogen fertilizer while symptoms are actively spreading.',
      'Drain deep floodwater gently if the plot is submerged.',
    ],
    whatNotToDo: [
      'Do not spray ordinary fungicides—they do not control bacterial blight.',
      'Do not clip wet seedling tips with dirty knives.',
    ],
    prevention: [
      'Plant clean, certified, tolerant seed and avoid saving seed from diseased fields.',
      'Keep fields free of grassy weeds that host bacteria around bunds.',
      'Balance nutrients and avoid excessive nitrogen.',
    ],
    askOfficer:
      'Ask an extension officer to confirm bacterial blight before spending money on any spray.',
    productTypes: ['copper hydroxide'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'rice-yellow-mottle',
    crop: 'rice',
    name: 'Rice yellow mottle virus',
    type: 'disease',
    symptoms:
      'Young leaves show pale yellow-green mottling and thin streaks, twisting slightly. Infected hills stay stunted, produce fewer tillers, and have poor empty panicles.',
    symptomsShort: 'Yellow-green mottled streaks on leaves with stunted hills and few tillers.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['rymv', 'mottle', 'virus', 'yellow rice', 'stunted', 'empty grains'],
    likelyCause: 'A virus spread by leaf beetles, contaminated water, hands, knives, and brushing against infected plants.',
    firstSteps: [
      'Pull out and destroy clearly infected clumps early before handling healthy rows.',
      'Wash hands, boots, and tools after working inside an affected plot.',
      'Keep bunds clear of wild rice and grassy weeds.',
    ],
    whatNotToDo: [
      'Do not use fungicide or antibiotics—nothing cures a plant virus.',
      'Do not reuse nursery water from an infected bed for healthy seedlings.',
    ],
    prevention: [
      'Use RYMV-tolerant rice varieties and clean nursery sites.',
      'Transplant healthy seedlings only and maintain good spacing.',
      'Clean tools and avoid working through wet diseased plots first.',
    ],
    askOfficer:
      'Ask an extension officer to confirm RYMV and guide you to tolerant seed for the next season.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'rice-stem-borer',
    crop: 'rice',
    name: 'Rice stem borer',
    type: 'pest',
    symptoms:
      'During vegetative growth the centre leaf dries brown (dead heart). After heading, whole panicles turn white, stand upright, and contain empty husks (whitehead).',
    symptomsShort: 'Dried central shoots (dead heart) or upright empty white panicles.',
    symptomTags: ['wilting', 'holes_leaves', 'small_fruits'],
    searchKeywords: ['stem borer', 'dead heart', 'whitehead', 'empty panicle', 'bored stem', 'worm'],
    likelyCause: 'Moth larvae boring inside the lower rice stem, cutting off water and nutrients to the growing shoot or grain head.',
    firstSteps: [
      'Pull out dead-heart tillers gently to inspect for larvae inside the stem.',
      'Remove and destroy heavily infested stubble after harvest.',
      'Check neighbouring fields and bund weeds for moth eggs.',
    ],
    whatNotToDo: [
      'Do not spray broad-spectrum insecticides routinely when damage is minor, as this kills helpful spiders and wasps.',
      'Do not leave tall dry stubble standing between seasons.',
    ],
    prevention: [
      'Plant at the same time as nearby farmers to break pest cycles.',
      'Cut rice low at harvest and plough or compost stubble promptly.',
      'Use clean balanced fertilizer—over-fertilized lush rice attracts more moths.',
    ],
    askOfficer:
      'Ask an extension officer if many dead hearts or whiteheads appear across the plot.',
    productTypes: ['lambda-cyhalothrin', 'cypermethrin', 'chlorantraniliprole'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'rice-iron-deficiency',
    crop: 'rice',
    name: 'Iron deficiency and nutrient stress',
    type: 'nutrient',
    symptoms:
      'Newest upper leaves turn pale yellow or almost white between the veins while veins stay slightly greener. Older leaves stay greener unless stress continues.',
    symptomsShort: 'Pale yellowing between veins on the newest upper rice leaves.',
    symptomTags: ['yellow_leaves'],
    searchKeywords: ['iron', 'chlorosis', 'pale leaves', 'interveinal', 'upland rice', 'nutrient'],
    likelyCause: 'Poor iron uptake in alkaline, dry, compacted, or poorly drained upland soils, or unbalanced soil pH.',
    firstSteps: [
      'Check soil moisture—dry upland soils lock up iron until watered evenly.',
      'Check whether water drains properly in low spots or stays stale and stagnant.',
      'Add organic compost around plots before the next sowing cycle.',
    ],
    whatNotToDo: [
      'Do not dump heavy lime onto upland rice fields that are already pale on top leaves.',
      'Do not spray fungicides for pale nutrient yellowing.',
    ],
    prevention: [
      'Build soil organic matter with compost or crop residues.',
      'Maintain steady soil moisture and avoid compacting root zones.',
      'Use rice varieties adapted to local upland or lowland soil conditions.',
    ],
    askOfficer:
      'Ask an extension officer for a soil pH and nutrient check before buying foliar micronutrients.',
    productTypes: ['NPK 15-15-15', 'ferrous sulfate (soil/foliar only after advice)'],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== CASSAVA (5) ====================
  {
    id: 'cassava-mosaic-disease',
    crop: 'cassava',
    name: 'Cassava mosaic disease',
    type: 'disease',
    symptoms:
      'Young leaves develop patches of yellow, pale green, and dark green (mosaic pattern). Leaves twist, curl, shrink in size, and plants yield much smaller tubers.',
    symptomsShort: 'Yellow-green mosaic patches, twisted small leaves, and poor tubers.',
    symptomTags: ['yellow_leaves', 'curled_leaves', 'small_fruits'],
    searchKeywords: ['mosaic', 'cmd', 'whitefly', 'twisted leaf', 'mottled', 'small tuber', 'virus'],
    likelyCause: 'A virus spread mainly by planting infected stem cuttings and carried between plants by tiny whiteflies.',
    firstSteps: [
      'Mark healthy plants for future stems and avoid cutting planting material from diseased stands.',
      'Rogue (pull out and destroy) young plants showing strong mosaic symptoms early.',
      'Inspect leaf undersides for clouds of tiny whiteflies.',
    ],
    whatNotToDo: [
      'Do not take stem cuttings from any plant showing mosaic patches.',
      'Do not spray fungicide—it has no effect on viruses.',
    ],
    prevention: [
      'Always use clean, certified, mosaic-resistant cassava cuttings.',
      'Start new plantings away from old heavily infected cassava plots.',
      'Keep fields weeded so healthy stands establish fast.',
    ],
    askOfficer:
      'Ask an extension officer where to source clean, resistant cassava stems in your LGA.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cassava-brown-streak',
    crop: 'cassava',
    name: 'Cassava brown streak',
    type: 'disease',
    symptoms:
      'Feathery yellow patches appear along secondary veins of older lower leaves. Dark brown streaks may show on green stems, and roots hide dry brown corky rot inside.',
    symptomsShort: 'Yellow patches on older leaves with dry brown corky rot inside roots.',
    symptomTags: ['yellow_leaves', 'rotting_roots'],
    searchKeywords: ['brown streak', 'cbsd', 'root rot', 'corky', 'dark lines', 'cassava root'],
    likelyCause: 'A viral disease transmitted through infected stem cuttings and whiteflies.',
    firstSteps: [
      'Cut open a few suspicious harvested roots to check for dry brown patches inside.',
      'Separate affected tubers promptly and destroy badly spoiled roots away from planting beds.',
      'Never save stems from plots where brown streak was confirmed.',
    ],
    whatNotToDo: [
      'Do not assume healthy-looking leaves mean roots are free from disease.',
      'Do not share stems from suspected plots with neighbours.',
    ],
    prevention: [
      'Source clean, tested, tolerant cassava stems only.',
      'Inspect fields during the season and remove clearly diseased stands early.',
      'Rotate with legumes or cereals after removing infected residue.',
    ],
    askOfficer:
      'Ask an extension officer immediately if you see dry brown rot inside cassava roots while leaves looked almost normal.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cassava-green-mite',
    crop: 'cassava',
    name: 'Cassava green mite',
    type: 'pest',
    symptoms:
      'Tiny yellow speckles appear on young upper leaves during dry weather. Leaves shrink, turn bronzed or pale, and the shoot tip looks bare like a candlestick.',
    symptomsShort: 'Tiny yellow speckles on young upper leaves in dry weather; bare tips.',
    symptomTags: ['yellow_leaves', 'spots_leaves'],
    searchKeywords: ['green mite', 'mite', 'dry season', 'speckles', 'candlestick', 'tiny yellow dots'],
    likelyCause: 'Microscopic sap-sucking mites feeding on the underside of young leaves, multiplying fast during the dry season.',
    firstSteps: [
      'Check the underside of young shoots during dry spells using a hand lens if available.',
      'Mulch around cassava plants to hold soil moisture and reduce plant stress.',
      'Keep weeds down so cassava roots stay strong during dry months.',
    ],
    whatNotToDo: [
      'Do not spray broad-spectrum insecticides casually—they kill helpful mites that naturally eat green mites.',
    ],
    prevention: [
      'Plant early at the start of the rains so plants grow strong before dry season.',
      'Choose mite-tolerant cassava varieties recommended locally.',
      'Keep soil fertile with compost or balanced nutrients.',
    ],
    askOfficer:
      'Ask an extension officer if mites persist into the rainy season or stunt a large section of the farm.',
    productTypes: ['abamectin (only if advised by extension officer)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cassava-mealybug',
    crop: 'cassava',
    name: 'Cassava mealybug',
    type: 'pest',
    symptoms:
      'Fluffy white cotton-like clusters pack onto shoot tips and leaf undersides. Upper stems bunch tightly together (bunchy top), curl, and shed leaves.',
    symptomsShort: 'White cotton-like clusters on shoot tips with bunched curled leaves.',
    symptomTags: ['white_powder', 'curled_leaves'],
    searchKeywords: ['mealybug', 'white cotton', 'fluffy', 'bunchy', 'sticky', 'white clusters'],
    likelyCause: 'Small soft sap-sucking insects coated in white wax, spreading easily on cuttings and during dry windy weather.',
    firstSteps: [
      'Cut off heavily coated shoot tips and seal or destroy them away from the farm.',
      'On small plots, rinse affected tips carefully with clean water or mild soapy water.',
      'Check neighbouring stands so new pockets are caught early.',
    ],
    whatNotToDo: [
      'Do not move stem cuttings from infested plots to clean areas.',
      'Do not ignore early white cottony tips before the dry season peaks.',
    ],
    prevention: [
      'Inspect planting stems carefully before sowing.',
      'Plant early so cassava establishes before dry months.',
      'Avoid spraying unnecessary broad insecticides that wipe out natural parasitic wasps.',
    ],
    askOfficer:
      'Ask an extension officer if mealybugs spread widely across many stands or return rapidly after pruning.',
    productTypes: ['imidacloprid (only if advised by extension officer)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cassava-root-rot',
    crop: 'cassava',
    name: 'Cassava root rot',
    type: 'disease',
    symptoms:
      'Leaves suddenly turn yellow, wilt, and drop even when soil is wet. Dug roots feel soft, watery, discoloured, and often have a sour foul smell.',
    symptomsShort: 'Wilting leaves with soft, watery, foul-smelling rotting roots.',
    symptomTags: ['wilting', 'rotting_roots', 'yellow_leaves'],
    searchKeywords: ['root rot', 'rotting root', 'foul smell', 'soft tuber', 'waterlogged', 'swamp'],
    likelyCause: 'Soil fungi and bacteria attacking roots in poorly drained, waterlogged, compacted, or repeatedly cropped cassava land.',
    firstSteps: [
      'Pull out rotted plants and carry spoiled roots away from the field.',
      'Dig shallow channels to drain standing water off low patches.',
      'Harvest remaining healthy mature roots early from wet areas.',
    ],
    whatNotToDo: [
      'Do not replant cassava in the exact same waterlogged spot right away.',
      'Do not leave rotting tubers lying inside the field.',
    ],
    prevention: [
      'Plant cassava on ridges or mounds where drainage is poor.',
      'Rotate cassava with maize, legumes, or leafy vegetables.',
      'Add organic matter to improve soil structure and drainage.',
    ],
    askOfficer:
      'Ask an extension officer to check soil drainage and recommend a safe rotation plan.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== YAM (5) ====================
  {
    id: 'yam-anthracnose',
    crop: 'yam',
    name: 'Yam anthracnose',
    type: 'disease',
    symptoms:
      'Small dark brown or black spots appear on leaves and vines, expanding rapidly in heavy rain until leaves blacken, curl, and die back ("dieback" or "scorch").',
    symptomsShort: 'Dark brown-black leaf and vine spots causing scorched dieback after rain.',
    symptomTags: ['spots_leaves', 'wilting'],
    searchKeywords: ['anthracnose', 'scorch', 'dieback', 'black spots', 'yam vine', 'fungus'],
    likelyCause: 'A fungal disease splashed onto vines by rain, worsened by un-staked sprawling vines, shade, and planting infected seed yams.',
    firstSteps: [
      'Stake trailing vines cleanly up off the damp soil so leaves dry faster after rain.',
      'Prune and remove heavily blackened dead shoots away from the mounds.',
      'Avoid brushing against wet vines while moving through rows.',
    ],
    whatNotToDo: [
      'Do not leave yam vines tangled on the wet ground during peak rains.',
      'Do not use seed yams from badly scorched plots if clean seed is available.',
    ],
    prevention: [
      'Use clean healthy seed yams and rotate yam with cereals or legumes.',
      'Stake vines early and space mounds well for airflow.',
      'Clear dry infected vine debris after harvest.',
    ],
    askOfficer:
      'Ask an extension officer if leaf blackening spreads rapidly right after rain across the farm.',
    productTypes: ['mancozeb', 'copper hydroxide', 'carbendazim'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'yam-mosaic-virus',
    crop: 'yam',
    name: 'Yam mosaic virus',
    type: 'disease',
    symptoms:
      'Mottled green and yellow patches, vein banding, and narrow distorted or curled leaves appear on young vines. Plants stay weak and yield small tubers.',
    symptomsShort: 'Green-yellow mottled curled leaves with weak vines and small tubers.',
    symptomTags: ['yellow_leaves', 'curled_leaves', 'small_fruits'],
    searchKeywords: ['mosaic', 'ymv', 'virus', 'mottled', 'curled leaf', 'small yam'],
    likelyCause: 'A virus carried from season to season in infected seed yams and spread by aphids feeding on tender shoots.',
    firstSteps: [
      'Tag visibly infected stands with a ribbon so you never keep their tubers for seed.',
      'Pull out severely stunted young plants early to lower spread.',
      'Weed carefully around mounds to remove plants hosting aphids.',
    ],
    whatNotToDo: [
      'Do not cut infected seed yams and healthy seed yams with the same unwashed knife.',
      'Do not spray fungicide hoping to cure mosaic.',
    ],
    prevention: [
      'Select seed tubers only from vigorous, symptom-free vines.',
      'Disinfect cutting knives cleanly between setts.',
      'Use tolerant local varieties recommended in your area.',
    ],
    askOfficer:
      'Ask an extension officer where to source clean seed yams or minisett training.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'yam-beetle',
    crop: 'yam',
    name: 'Yam beetle',
    type: 'pest',
    symptoms:
      'Round shallow or deep feeding holes (pits) chewed into the skin and flesh of growing tubers underground, found mostly at harvest. Holes open the way for storage rot.',
    symptomsShort: 'Round chewed holes or pits on harvested yam tubers.',
    symptomTags: ['holes_leaves', 'rotting_roots'],
    searchKeywords: ['yam beetle', 'beetle', 'holes in yam', 'pits', 'chewed tuber', 'underground pest'],
    likelyCause: 'Dark adult beetles living in wet swampy breeding sites that fly into yam fields at night to feed on growing tubers.',
    firstSteps: [
      'Sort punctured tubers immediately at harvest and eat or sell them first.',
      'Do not place beetle-damaged yams in the main long-term barn.',
      'Check if holes are dry or turning soft with rot.',
    ],
    whatNotToDo: [
      'Do not store badly chewed tubers next to healthy unbroken yams.',
      'Do not pour unlabelled strong soil poisons into yam mounds.',
    ],
    prevention: [
      'Avoid planting yams directly beside low swampy beetle breeding ground when possible.',
      'Adjust planting timing with local extension guidance.',
      'Rotate yam fields every season.',
    ],
    askOfficer:
      'Ask an extension officer for approved safe planting-time beetle control options in your area.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'yam-tuber-rot',
    crop: 'yam',
    name: 'Yam tuber rot',
    type: 'disease',
    symptoms:
      'Soft watery spots or dry crumbly white, brown, or bluish mould patches appear on yam tubers, often starting at cuts or bruises in storage, with a sour smell.',
    symptomsShort: 'Soft or mouldy rotting patches on tubers starting at bruises or cuts.',
    symptomTags: ['rotting_roots'],
    searchKeywords: ['tuber rot', 'storage rot', 'mouldy yam', 'soft yam', 'rotting root', 'barn'],
    likelyCause: 'Fungi and bacteria entering through harvest wounds, beetle holes, sunburn, or damp poorly ventilated storage barns.',
    firstSteps: [
      'Remove rotting tubers from the storage barn right away.',
      'Inspect nearby tubers weekly for soft spots or dampness.',
      'Dry harvested tubers briefly in shade before stacking in a breezy rack.',
    ],
    whatNotToDo: [
      'Do not wash yams and stack them wet inside closed warm sacks.',
      'Do not drop or bruise tubers harshly during harvest and transport.',
    ],
    prevention: [
      'Cure small harvest cuts gently in airy shade before storage.',
      'Store yams off the ground on dry well-ventilated shaded shelves.',
      'Dust fresh healthy seed yam cuts only with clean wood ash or recommended safe material.',
    ],
    askOfficer:
      'Ask an extension officer if storage losses keep repeating despite careful curing and dry shelves.',
    productTypes: ['mancozeb (seed yam treatment only if advised)', 'clean wood ash (traditional cut protection)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'yam-nematodes',
    crop: 'yam',
    name: 'Yam nematodes (dry rot)',
    type: 'pest',
    symptoms:
      'Rough cracked scaly skin on harvested tubers with shallow dark brown dry rot just beneath the peel. Severely affected tubers shrivel and sprout poorly in storage.',
    symptomsShort: 'Cracked scaly skin with shallow brown dry rot just beneath the peel.',
    symptomTags: ['rotting_roots', 'small_fruits'],
    searchKeywords: ['nematode', 'dry rot', 'cracked skin', 'scaly yam', 'shrivelled', 'soil worm'],
    likelyCause: 'Microscopic worms (nematodes) feeding inside yam skin, spread mostly by planting infected seed tubers or cropping yam on the same soil.',
    firstSteps: [
      'Cut shallowly into cracked patches at harvest to separate affected tubers.',
      'Keep affected yams out of your seed stock for next planting.',
      'Use affected yams promptly for food where flesh inside stays firm.',
    ],
    whatNotToDo: [
      'Do not replant cracked, scaly seed yams into fresh clean land.',
      'Do not crop yam in the exact same plot year after year.',
    ],
    prevention: [
      'Choose smooth, crack-free seed tubers only.',
      'Rotate yam with groundnut, cowpea, or maize for at least two seasons.',
      'Add organic manure and compost to keep soil healthy.',
    ],
    askOfficer:
      'Ask an extension officer about hot-water seed treatment steps or clean minisett sources.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== PLANTAIN (5) ====================
  {
    id: 'plantain-black-sigatoka',
    crop: 'plantain',
    name: 'Black Sigatoka',
    type: 'disease',
    symptoms:
      'Thin reddish-brown streaks appear on lower leaves and widen into dark brown or black spots with yellow edges. Leaves dry out early, reducing bunch size and ripening fruit prematurely.',
    symptomsShort: 'Brown-black streaks drying leaves early and shrinking plantain bunches.',
    symptomTags: ['spots_leaves', 'yellow_leaves', 'small_fruits'],
    searchKeywords: ['sigatoka', 'black leaf', 'streaks', 'spots', 'drying leaves', 'small bunch'],
    likelyCause: 'A fungal leaf disease carried by wind and rain, spreading quickly in humid crowded plantations and during the rainy season.',
    firstSteps: [
      'Trim only the dead brown parts of infected leaves using a clean cutlass.',
      'Clear weeds and excess suckers so air flows freely through the mat.',
      'Drop trimmed leaf pieces upside down on the ground away from young shoots.',
    ],
    whatNotToDo: [
      'Do not cut off all green healthy leaves—the plant needs them to fill the bunch.',
      'Do not let dense suckers crowd one mat.',
    ],
    prevention: [
      'Keep proper spacing between mats and practice regular desuckering.',
      'Feed mats with organic mulch and potassium so plants grow stronger.',
      'Use Sigatoka-tolerant plantain or hybrid varieties where available.',
    ],
    askOfficer:
      'Ask an extension officer if young upper leaves near the bunch turn black before fruit fills.',
    productTypes: ['mancozeb', 'propiconazole', 'azoxystrobin'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'plantain-banana-weevil',
    crop: 'plantain',
    name: 'Banana/plantain weevil',
    type: 'pest',
    symptoms:
      'Leaves turn dull yellow and wilt, growth slows, and plants snap or topple easily at ground level. Slicing open the underground corm shows dark tunnels bored by grubs.',
    symptomsShort: 'Tunnels inside the base corm causing wilting and toppling plants.',
    symptomTags: ['wilting', 'holes_leaves', 'rotting_roots'],
    searchKeywords: ['weevil', 'borer', 'topple', 'fall over', 'corm', 'tunnels', 'base rot'],
    likelyCause: 'Adult dark beetles laying eggs at the plant base; white legless grubs tunnel through the corm, weakening anchorage and water uptake.',
    firstSteps: [
      'Inspect fallen plants by slicing the underground base corm for bored tunnels.',
      'Chop old harvested pseudostems cleanly so they do not shelter breeding beetles.',
      'Keep mulch pulled a short distance back from the immediate base of the stem.',
    ],
    whatNotToDo: [
      'Do not leave whole rotting harvested stems lying upright next to healthy mats.',
      'Do not move suckers with visible tunnels into a new clean plot.',
    ],
    prevention: [
      'Start new plots using clean pared (peeled) suckers free of dark tunnels.',
      'Maintain healthy vigorous mats with balanced compost and water.',
      'Clean up fallen plant debris regularly.',
    ],
    askOfficer:
      'Ask an extension officer about safe sucker-paring methods and trapping weevils if many mats topple.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'plantain-bunchy-top',
    crop: 'plantain',
    name: 'Bunchy top virus',
    type: 'disease',
    symptoms:
      'New leaves emerge narrow, short, upright, and bunched together at the top like a rosette. Leaf edges curl and turn yellow, and plants stop producing normal bunches.',
    symptomsShort: 'Short upright bunched top leaves with curled yellow edges; no bunch.',
    symptomTags: ['curled_leaves', 'yellow_leaves', 'small_fruits'],
    searchKeywords: ['bunchy top', 'rosette', 'choked', 'upright leaves', 'virus', 'aphid'],
    likelyCause: 'A serious plant virus carried by dark banana aphids and spread when farmers plant suckers taken from an infected mat.',
    firstSteps: [
      'Do not move or share any sucker from the affected mat or nearby mats.',
      'Inspect the leaf stalks for tiny dark aphids hidden in tight folds.',
      'Report suspected bunchy top to an extension officer before cutting and moving material.',
    ],
    whatNotToDo: [
      'Do not spray fungicide or fertilizer thinking the mat will recover.',
      'Do not leave infected mats standing next to clean plantain farms.',
    ],
    prevention: [
      'Plant only certified clean suckers from virus-free sources.',
      'Check new plantings regularly for stunted upright shoots.',
      'Destroy confirmed infected mats completely including all suckers.',
    ],
    askOfficer:
      'Ask an extension officer immediately to confirm bunchy top and guide safe full removal of the mat.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'plantain-potassium-deficiency',
    crop: 'plantain',
    name: 'Potassium deficiency',
    type: 'nutrient',
    symptoms:
      'Outer edges and tips of older leaves turn bright orange-yellow, then dry brown and curl downward. Bunches remain small with thin fingers and weak stalks.',
    symptomsShort: 'Yellow-orange drying along edges of older leaves and small thin bunches.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['potassium', 'orange leaf', 'leaf margin', 'thin fingers', 'small bunch', 'nutrient'],
    likelyCause: 'Low soil potassium after repeated heavy cropping on sandy or weathered soil without returning organic mulch or potash.',
    firstSteps: [
      'Apply thick organic mulch (dry grass, cocoa husks, chopped clean stalks) around the mat.',
      'Add clean wood ash lightly around the root zone—never piled straight onto the stem.',
      'Water dry mats if possible so roots can absorb nutrients.',
    ],
    whatNotToDo: [
      'Do not add excess nitrogen alone without potassium—it makes stalks weak and prone to snapping.',
      'Do not burn crop residue outside the plot and throw away the ash.',
    ],
    prevention: [
      'Feed plantain mats with compost, manure, or potassium-rich fertilizer regularly.',
      'Keep chopped leaves and clean mulch around mats to recycle potash.',
      'Check soil fertility each year before peak fruiting.',
    ],
    askOfficer:
      'Ask an extension officer to confirm potassium shortage and guide balanced fertilizer timing.',
    productTypes: ['MOP (muriate of potash)', 'NPK 15-15-15', 'clean wood ash'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'plantain-wind-drought-stress',
    crop: 'plantain',
    name: 'Wind and drought stress',
    type: 'water_weather',
    symptoms:
      'Leaves shred heavily in strong gusts, droop and fold upward in midday heat, and stems lean or snap under heavy bunches when soil dries hard.',
    symptomsShort: 'Shredded drooping leaves, folded blades, and leaning stems in dry or windy spells.',
    symptomTags: ['wilting'],
    searchKeywords: ['wind', 'drought', 'dry weather', 'heat', 'leaning', 'snapped', 'drooping'],
    likelyCause: 'Strong seasonal winds, shallow root zones, dry compacted soil, or heavy fruiting stalks without physical prop support.',
    firstSteps: [
      'Prop leaning bunch-bearing stems carefully using sturdy forked wooden poles.',
      'Lay thick dry mulch around the mat to cool soil and hold moisture.',
      'Water deeply during prolonged dry spells if water is available.',
    ],
    whatNotToDo: [
      'Do not strip healthy green leaves during dry heat.',
      'Do not pile soil tightly high against a rotting stem base.',
    ],
    prevention: [
      'Plant windbreaks (trees or dense hedgerows) on the windy edge of the farm.',
      'Keep soil deep, well-mulched, and rich in organic matter.',
      'Prop heavy bearing plants early before wind gusts arrive.',
    ],
    askOfficer:
      'Ask an extension officer for windbreak tree choices and water-saving mulch ideas suited to your farm.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== TOMATO (5) ====================
  {
    id: 'tomato-early-blight',
    crop: 'tomato',
    name: 'Early blight',
    type: 'disease',
    symptoms:
      'Dark brown circular spots with target-like rings appear first on older lower leaves, often ringed by yellow halos. Lower leaves yellow, dry, and drop upward along the stem.',
    symptomsShort: 'Dark brown ringed "target" spots with yellow halos on older lower leaves.',
    symptomTags: ['spots_leaves', 'yellow_leaves'],
    searchKeywords: ['early blight', 'target spot', 'rings', 'brown spots', 'yellow halo', 'tomato spots'],
    likelyCause: 'A soil-borne fungus splashed onto lower leaves by rain or overhead watering, thriving in warm humid weather.',
    firstSteps: [
      'Snip off heavily spotted lower leaves cleanly and carry them away from the plot.',
      'Water gently at the base of the plant instead of wetting the leaves.',
      'Stake plants upright and mulch under them to stop soil splashing.',
    ],
    whatNotToDo: [
      'Do not throw blighted leaves beside the tomato beds.',
      'Do not water overhead late in the evening when leaves stay wet all night.',
    ],
    prevention: [
      'Rotate tomatoes with non-solanaceous crops (maize, beans, okra) for 2–3 seasons.',
      'Stake plants, space rows well, and use clean mulch beneath plants.',
      'Keep weeds clear around beds to improve airflow.',
    ],
    askOfficer:
      'Ask an extension officer if spots move rapidly up to the flowers and green fruits.',
    productTypes: ['mancozeb', 'copper hydroxide', 'chlorothalonil', 'azoxystrobin'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'tomato-late-blight',
    crop: 'tomato',
    name: 'Late blight',
    type: 'disease',
    symptoms:
      'Irregular dark green to black water-soaked patches appear rapidly on leaves and stems during cool wet weather, with faint white fuzzy growth underneath. Fruit turns brown and firm-rotted.',
    symptomsShort: 'Water-soaked dark patches spreading fast on leaves, stems, and fruit in wet weather.',
    symptomTags: ['spots_leaves', 'white_powder', 'wilting'],
    searchKeywords: ['late blight', 'water soaked', 'black patch', 'white fuzz', 'wet weather', 'rapid rot'],
    likelyCause: 'An aggressive fungus-like disease spreading rapidly by wind and rain in cool, misty, or rainy periods.',
    firstSteps: [
      'Cut and bag heavily blighted stems and fruits immediately so spores do not spread.',
      'Improve airflow around rows and stop overhead watering completely.',
      'Alert neighbouring growers if wet cool weather is forecast.',
    ],
    whatNotToDo: [
      'Do not compost late-blight vines—burn or bury them deeply away from beds.',
      'Do not wait several days once dark water-soaked patches start spreading.',
    ],
    prevention: [
      'Use wide spacing, staking, and clean dry mulch.',
      'Avoid planting tomato right next to Irish potato or old blighted beds.',
      'Monitor forecasts during cool misty wet spells.',
    ],
    askOfficer:
      'Ask an extension officer urgently as soon as water-soaked dark patches spread across several plants.',
    productTypes: ['mancozeb', 'copper oxychloride', 'metalaxyl-M + mancozeb'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'tomato-bacterial-wilt',
    crop: 'tomato',
    name: 'Bacterial wilt',
    type: 'disease',
    symptoms:
      'The whole plant suddenly droops and wilts during the warm day while leaves still look green, even though the soil is moist. Stem bases feel firm outside but look brown inside.',
    symptomsShort: 'Sudden green wilting in moist soil while leaves stay green.',
    symptomTags: ['wilting'],
    searchKeywords: ['bacterial wilt', 'wilting', 'drooping', 'green wilt', 'sudden death', 'moist soil'],
    likelyCause: 'Soil bacteria blocking the water tubes inside the stem, entering through tiny root wounds caused by tools or nematodes.',
    firstSteps: [
      'Pull out wilted plants including roots and soil clump and destroy them outside the field.',
      'Simple check: suspend a cut lower stem piece in a clear glass of clean water to look for fine milky threads streaming out.',
      'Wash knives, hoes, and hands after handling wilted plants.',
    ],
    whatNotToDo: [
      'Do not pour extra water thinking the wilted plant is thirsty.',
      'Do not spray fungicide or leave uprooted stems lying inside the plot.',
    ],
    prevention: [
      'Rotate tomatoes away from pepper, eggplant, and potato for several seasons.',
      'Plant on well-drained raised beds and use clean nursery soil.',
      'Choose wilt-tolerant tomato varieties when available.',
    ],
    askOfficer:
      'Ask an extension officer to confirm bacterial wilt and plan safe long rotation for the affected bed.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'tomato-blossom-end-rot',
    crop: 'tomato',
    name: 'Blossom-end rot',
    type: 'nutrient',
    symptoms:
      'A flat, sunken, dark brown or black leathery patch forms on the bottom end of green or ripening tomato fruits. Leaves normally stay green and healthy.',
    symptomsShort: 'Sunken dark leathery patch on the bottom end of tomato fruits.',
    symptomTags: ['rotting_roots', 'small_fruits'],
    searchKeywords: ['blossom end rot', 'black bottom', 'calcium', 'tomato fruit rot', 'leathery'],
    likelyCause: 'Calcium shortage inside the developing fruit, usually triggered by uneven watering (dry then soaked), heat stress, or root disturbance—not a germ.',
    firstSteps: [
      'Pick off badly damaged fruits so the plant puts energy into new healthy ones.',
      'Begin steady even watering so soil stays lightly moist instead of swinging wet to dry.',
      'Add organic mulch around plants to slow soil evaporation.',
    ],
    whatNotToDo: [
      'Do not spray fungicide—blossom-end rot is not a fungal disease.',
      'Do not hoe deeply right next to stems and slice shallow roots.',
    ],
    prevention: [
      'Keep a consistent watering schedule and mulch rows early.',
      'Avoid excessive high-nitrogen fertilizer during fruiting.',
      'Add compost and check soil pH before planting.',
    ],
    askOfficer:
      'Ask an extension officer for a soil pH check if the problem persists despite even watering.',
    productTypes: ['calcium nitrate (only after soil advice)', 'agricultural lime (pre-plant if soil is acidic)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'tomato-leaf-curl',
    crop: 'tomato',
    name: 'Tomato yellow leaf curl',
    type: 'disease',
    symptoms:
      'Young upper leaves curl sharply upward into small cupped shapes, turn yellow around the edges, and feel stiff and thick. Flowers drop and few small fruits form.',
    symptomsShort: 'Stiff upward-curled yellow-edged small leaves with flower drop.',
    symptomTags: ['curled_leaves', 'yellow_leaves', 'small_fruits'],
    searchKeywords: ['leaf curl', 'tylc', 'curled', 'whitefly', 'cupped', 'stunted tomato'],
    likelyCause: 'A virus transmitted by tiny whiteflies feeding on young tomato shoots.',
    firstSteps: [
      'Gently shake leaves early in the morning to check for tiny whiteflies flying up.',
      'Pull out and destroy severely curled young seedlings so whiteflies do not spread the virus.',
      'Use yellow sticky traps in small gardens or nurseries to monitor whiteflies.',
    ],
    whatNotToDo: [
      'Do not spray fungicides—leaf curl is viral.',
      'Do not keep old infected tomato plants beside fresh seedlings.',
    ],
    prevention: [
      'Protect seedlings in the nursery under fine insect netting.',
      'Plant virus-tolerant tomato varieties when available.',
      'Clear weeds around plots and control whiteflies early.',
    ],
    askOfficer:
      'Ask an extension officer if many young plants curl right after transplanting.',
    productTypes: ['imidacloprid (whitefly vector management only if advised)', 'neem-based sprays'],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== PEPPER (5) ====================
  {
    id: 'pepper-anthracnose',
    crop: 'pepper',
    name: 'Pepper anthracnose (fruit rot)',
    type: 'disease',
    symptoms:
      'Sunken circular brown or black spots form on ripening and ripe pepper fruits, sometimes showing faint rings or sticky orange-pink specks in wet weather.',
    symptomsShort: 'Sunken brown or black circular rotting spots on ripe pepper fruits.',
    symptomTags: ['spots_leaves', 'rotting_roots'],
    searchKeywords: ['anthracnose', 'pepper rot', 'fruit spot', 'sunken spot', 'ripe pepper'],
    likelyCause: 'A fungus carried on infected seed and splashed by rain between fruits and leaves in warm wet weather.',
    firstSteps: [
      'Pick off all spotted rotting fruits immediately and destroy them far from the plot.',
      'Avoid picking peppers while leaves and fruits are soaking wet.',
      'Keep rows weeded so air dries fruits quickly after rain.',
    ],
    whatNotToDo: [
      'Do not extract seed from spotted or rotting pepper fruits.',
      'Do not drop rotten fruits in the furrows between beds.',
    ],
    prevention: [
      'Use clean healthy seed from spotless fruits.',
      'Rotate pepper with maize, cowpea, or leafy crops.',
      'Water at the soil line and mulch beds to reduce splash.',
    ],
    askOfficer:
      'Ask an extension officer if spots appear on green unripe fruits across the plot.',
    productTypes: ['mancozeb', 'copper hydroxide', 'azoxystrobin'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'pepper-aphids',
    crop: 'pepper',
    name: 'Pepper aphids',
    type: 'pest',
    symptoms:
      'Clusters of tiny soft green, yellow, or black insects gather under young leaves and tender tips. Leaves curl downward, turn sticky, and may grow black sooty mould.',
    symptomsShort: 'Tiny soft insects under young curled leaves with sticky sap.',
    symptomTags: ['curled_leaves', 'yellow_leaves'],
    searchKeywords: ['aphids', 'sticky', 'sooty', 'tiny bugs', 'green bugs', 'curled pepper'],
    likelyCause: 'Small sap-sucking aphids that reproduce fast on tender nitrogen-rich shoots and also carry plant viruses.',
    firstSteps: [
      'Spray the undersides of affected leaves with a gentle jet of clean water or mild soapy water in the morning.',
      'Pinch off heavily infested tender shoot tips on small plots.',
      'Look out for helpful ladybird beetles eating the aphids before using sprays.',
    ],
    whatNotToDo: [
      'Do not apply heavy excess nitrogen that makes leaves extra soft for aphids.',
      'Do not spray strong insecticides unnecessarily and kill ladybirds and bees.',
    ],
    prevention: [
      'Keep nursery beds protected and clear weeds near farm borders.',
      'Inspect leaf undersides once a week during dry warm spells.',
      'Avoid planting new pepper beside infested old pepper or eggplant.',
    ],
    askOfficer:
      'Ask an extension officer if aphid colonies rebound heavily or spread virus symptoms.',
    productTypes: ['neem-based sprays', 'potassium insecticidal soap', 'imidacloprid (only if advised)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'pepper-leaf-curl',
    crop: 'pepper',
    name: 'Pepper leaf curl',
    type: 'disease',
    symptoms:
      'Leaves curl upward or downward, wrinkle, shrink, and look pale or brittle. Plants stay stunted, flowers drop, and yields produce few small twisted peppers.',
    symptomsShort: 'Wrinkled curled small leaves with stunted plants and tiny fruits.',
    symptomTags: ['curled_leaves', 'small_fruits', 'yellow_leaves'],
    searchKeywords: ['leaf curl', 'wrinkled', 'twisted', 'mites', 'whitefly', 'virus', 'small pepper'],
    likelyCause: 'Often caused by viral infection spread by whiteflies or thrips, or heavy feeding by tiny mites underneath the leaves.',
    firstSteps: [
      'Check leaf undersides carefully for whiteflies, tiny thrips, or fine webbing.',
      'Pull out and destroy severely stunted viral plants early.',
      'Separate healthy vigorous rows by keeping weeds down.',
    ],
    whatNotToDo: [
      'Do not assume every curled pepper leaf needs fungicide.',
      'Do not save seed from curled stunted plants.',
    ],
    prevention: [
      'Raise seedlings under fine net protection.',
      'Use clean tolerant varieties and keep new plots away from old diseased pepper.',
      'Water and mulch evenly so plants handle stress better.',
    ],
    askOfficer:
      'Ask an extension officer to help tell apart virus curl from mite or thrips damage.',
    productTypes: ['abamectin (only if mites are confirmed by extension officer)', 'neem-based sprays'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'pepper-powdery-mildew',
    crop: 'pepper',
    name: 'Powdery mildew',
    type: 'disease',
    symptoms:
      'White powdery patches appear mainly on the underside of older leaves, while upper sides turn yellow and speckled. Affected leaves drop early, exposing fruits to sunburn.',
    symptomsShort: 'White powdery coating under leaves causing yellowing and leaf drop.',
    symptomTags: ['white_powder', 'yellow_leaves'],
    searchKeywords: ['powdery mildew', 'white powder', 'flour', 'dusty leaf', 'leaf drop'],
    likelyCause: 'A surface fungus thriving in warm dry days followed by cool humid nights with stagnant air between plants.',
    firstSteps: [
      'Remove heavily dusted fallen leaves away from the beds.',
      'Open airflow by spacing rows and clearing tall surrounding weeds.',
      'Water at the soil base instead of splashing dry crowded foliage.',
    ],
    whatNotToDo: [
      'Do not leave fallen powdery leaves piled under pepper plants.',
      'Do not overcrowd transplants.',
    ],
    prevention: [
      'Use wider spacing and balanced soil nutrients.',
      'Avoid excessive shade and keep beds well-drained.',
      'Inspect lower older leaves early in dry-cool harmattan periods.',
    ],
    askOfficer:
      'Ask an extension officer before spraying if white powder spreads across upper leaves.',
    productTypes: ['wettable sulfur', 'azoxystrobin', 'potassium bicarbonate'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'pepper-calcium-magnesium',
    crop: 'pepper',
    name: 'Calcium and magnesium shortage',
    type: 'nutrient',
    symptoms:
      'Older leaves turn yellow between green veins (magnesium), while young tips deform or fruits develop soft sunken dry patches near the side or tip (calcium).',
    symptomsShort: 'Yellowing between green veins on older leaves and soft spotted fruits.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['magnesium', 'calcium', 'interveinal', 'yellow leaf', 'soft pepper', 'nutrient'],
    likelyCause: 'Low magnesium or calcium uptake due to acidic soil, heavy rain leaching, uneven watering, or excess potash/nitrogen locking them out.',
    firstSteps: [
      'Water evenly and add organic mulch around pepper stems.',
      'Incorporate well-rotted compost around beds to buffer soil nutrients.',
      'Check if symptoms are only on older leaves (magnesium) or fruit tips (calcium).',
    ],
    whatNotToDo: [
      'Do not spray strong foliar salts in hot midday sunshine.',
      'Do not apply lime blindly without checking soil acidity.',
    ],
    prevention: [
      'Test soil pH periodically and add organic matter before planting.',
      'Keep steady soil moisture throughout flowering and fruiting.',
      'Use balanced fertilizer rather than high nitrogen alone.',
    ],
    askOfficer:
      'Ask an extension officer for a soil pH check before applying Epsom salt or lime.',
    productTypes: ['Epsom salt (magnesium sulfate)', 'agricultural lime', 'calcium nitrate'],
    statusLabel: DRAFT_LABEL,
  },

  // ==================== COCOA (5) ====================
  {
    id: 'cocoa-black-pod',
    crop: 'cocoa',
    name: 'Black pod disease',
    type: 'disease',
    symptoms:
      'Small brown water-soaked spots expand rapidly across cocoa pods until the entire pod turns black and covered with faint white mould during rainy months, rotting the beans inside.',
    symptomsShort: 'Fast-spreading brown to black wet rot covering cocoa pods.',
    symptomTags: ['spots_leaves', 'rotting_roots', 'white_powder'],
    searchKeywords: ['black pod', 'phytophthora', 'cocoa pod', 'black rot', 'rainy season', 'mouldy pod'],
    likelyCause: 'A fungus-like disease (Phytophthora) thriving in heavy rain, deep shade, wet soil splash, and unharvested rotten pods left hanging on trees.',
    firstSteps: [
      'Harvest and remove every black or spotted pod from trees and the ground frequently.',
      'Bury or destroy diseased pods far from healthy cocoa trees.',
      'Prune dense interlocking branches lightly so air and sunlight enter the canopy.',
    ],
    whatNotToDo: [
      'Do not leave black pods hanging on trees or piled against tree trunks.',
      'Do not break healthy pods with the same knife used on black pods without cleaning it.',
    ],
    prevention: [
      'Practice regular weeding, canopy pruning, and shade management.',
      'Keep ground drains clear so water does not pool around trunks.',
      'Harvest ripe pods promptly so fewer stay exposed.',
    ],
    askOfficer:
      'Ask an extension officer for the recommended rainy-season spray timing in your cocoa belt.',
    productTypes: ['copper oxide', 'copper hydroxide', 'mancozeb', 'metalaxyl-M + copper'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cocoa-mirids',
    crop: 'cocoa',
    name: 'Cocoa mirids (capsids)',
    type: 'pest',
    symptoms:
      'Dark sunken round lesions speckle young pods and green shoots. Tender twigs wilt, turn black, and die back ("stag-head" canopy) where insects feed in patches of open sunlight.',
    symptomsShort: 'Dark pitted spots on pods and dieback of young shoots and canopy.',
    symptomTags: ['spots_leaves', 'wilting'],
    searchKeywords: ['mirids', 'capsids', 'akate', 'dieback', 'cocoa pest', 'sunken pod spots'],
    likelyCause: 'Small shy sap-sucking bugs feeding at dawn and dusk, injecting saliva that kills bark and pod tissue and invites fungal dieback.',
    firstSteps: [
      'Inspect shaded pockets and sunlit canopy gaps in early morning for small brown-black bugs.',
      'Trim cleanly back dead blackened twigs below the damaged point.',
      'Keep farm clear of excess wild suckers growing straight up from trunks.',
    ],
    whatNotToDo: [
      'Do not clear away all overhead shade trees—sudden bright gaps trigger worse mirid outbreaks.',
      'Do not spray late when pods are ready for harvest without checking the label.',
    ],
    prevention: [
      'Maintain balanced, even light shade across the cocoa farm.',
      'Remove chupons (water shoots) regularly so bugs have fewer tender feeding tips.',
      'Repair canopy gaps by planting suitable shade seedlings.',
    ],
    askOfficer:
      'Ask an extension officer before choosing approved mirid sprays and safe spray intervals.',
    productTypes: ['imidacloprid', 'thiamethoxam', 'bifenthrin'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cocoa-swollen-shoot',
    crop: 'cocoa',
    name: 'Cocoa swollen shoot virus',
    type: 'disease',
    symptoms:
      'Unusual swellings appear on young stems, branches, and sometimes roots. Young leaves show red vein banding or yellow fern-like patterns, pods shrink, and trees slowly decline.',
    symptomsShort: 'Swollen young stems and branches with red-veined or yellow mottled leaves.',
    symptomTags: ['yellow_leaves', 'small_fruits'],
    searchKeywords: ['swollen shoot', 'cssvd', 'virus', 'mealybug', 'swollen branch', 'red veins'],
    likelyCause: 'A serious incurable cocoa virus transmitted from infected trees by mealybugs walking across touching branches or carried by ants.',
    firstSteps: [
      'Mark suspected trees clearly without moving cuttings or budwood from them.',
      'Check if branches of affected trees touch healthy neighbour trees.',
      'Contact your cocoa extension officer right away for inspection.',
    ],
    whatNotToDo: [
      'Do not take pods, seeds, or grafting sticks from swollen-shoot trees to start nurseries.',
      'Do not try to cure swollen shoot with fertilizer or fungicide.',
    ],
    prevention: [
      'Always plant certified clean hybrid cocoa seedlings.',
      'Maintain barrier crops (like plantain or oil palm belts) where advised between blocks.',
      'Inspect farms regularly to catch early stem swellings.',
    ],
    askOfficer:
      'Ask an extension officer immediately—confirmed swollen shoot requires official guidance on tree removal and replanting.',
    productTypes: [],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cocoa-stem-borer',
    crop: 'cocoa',
    name: 'Cocoa stem borer',
    type: 'pest',
    symptoms:
      'Small piles of sawdust-like wood shavings stick to holes in the bark of trunks and branches. Above the bore hole, leaves yellow, wilt, and the branch dies back.',
    symptomsShort: 'Bore holes with wood-shaving dust on trunks/branches and yellowing above.',
    symptomTags: ['holes_leaves', 'wilting', 'yellow_leaves'],
    searchKeywords: ['stem borer', 'sawdust', 'wood dust', 'bark hole', 'dying branch', 'cocoa trunk'],
    likelyCause: 'Beetle or moth larvae tunnelling beneath the bark and into the wood, cutting off water flow along the branch.',
    firstSteps: [
      'Prune off dead bored branches cleanly well below the lowest hole and destroy them.',
      'Scrape loose sawdust lightly around trunk holes to check if holes are active or old.',
      'Paint large clean pruning cuts with simple safe tree sealant if available.',
    ],
    whatNotToDo: [
      'Do not leave dead bored branches hanging inside the cocoa canopy.',
      'Do not slash trunks deeply with a cutlass trying to dig out grubs.',
    ],
    prevention: [
      'Keep cocoa trees strong with balanced shade, mulch, and regular pruning.',
      'Remove weak stressed trees that attract egg-laying borers.',
      'Inspect young trunks every few weeks during dry spells.',
    ],
    askOfficer:
      'Ask an extension officer if active holes appear low on the main trunk of many trees.',
    productTypes: ['lambda-cyhalothrin (spot guidance only if advised)'],
    statusLabel: DRAFT_LABEL,
  },
  {
    id: 'cocoa-magnesium-zinc-deficiency',
    crop: 'cocoa',
    name: 'Nutrient and zinc deficiency',
    type: 'nutrient',
    symptoms:
      'Older leaves show yellow patches between green veins (magnesium), while new flush leaves turn narrow, curved, pale yellow, and crowded (zinc). Yields fall over time.',
    symptomsShort: 'Yellowing between veins on old leaves; narrow pale curved new leaves.',
    symptomTags: ['yellow_leaves', 'curled_leaves', 'small_fruits'],
    searchKeywords: ['zinc', 'magnesium', 'narrow leaf', 'cocoa nutrient', 'yellow cocoa', 'little leaf'],
    likelyCause: 'Depleted soil minerals after years of pod harvests without returning compost/husk mulch, or overly acidic compacted soil.',
    firstSteps: [
      'Spread clean broken cocoa pod husks (away from trunk collar and free of black pod) and leaf litter as mulch.',
      'Adjust overly dense shade so trees receive gentle balanced sunlight.',
      'Clear grass weeds competing around young cocoa rings.',
    ],
    whatNotToDo: [
      'Do not heap wet rotting black-pod husks right against healthy cocoa trunks.',
      'Do not apply heavy unmeasured trace minerals without confirming soil needs.',
    ],
    prevention: [
      'Recycle clean leaf litter and composted organic matter under trees.',
      'Test soil pH and nutrient levels every couple of years.',
      'Keep steady moderate shade and good drainage.',
    ],
    askOfficer:
      'Ask an extension officer for a soil or leaf check before buying foliar zinc or magnesium blends.',
    productTypes: ['Epsom salt (magnesium sulfate)', 'zinc sulfate (only after advice)', 'NPK 15-15-15'],
    statusLabel: DRAFT_LABEL,
  },
];

// ---------- Helpers ----------

export function getCodexEntryById(id: string): CodexEntry | undefined {
  return CODEX_ENTRIES.find((entry) => entry.id === id);
}

export function getCodexEntryText(
  entry: CodexEntry,
  language: Language,
): { name: string; symptomsShort: string; firstStepShort: string } {
  if (language === 'en') {
    return {
      name: entry.name,
      symptomsShort: entry.symptomsShort,
      firstStepShort: entry.firstSteps[0] ?? '',
    };
  }
  const localized = CODEX_ENTRY_I18N[entry.id]?.[language];
  return {
    name: localized?.name ?? entry.name,
    symptomsShort: localized?.symptomsShort ?? entry.symptomsShort,
    firstStepShort: localized?.firstStepShort ?? entry.firstSteps[0] ?? '',
  };
}

export function getRelatedCodexEntries(entry: CodexEntry, limit = 4): CodexEntry[] {
  const candidates = CODEX_ENTRIES.filter((e) => e.id !== entry.id);
  const scored = candidates.map((cand) => {
    let score = 0;
    if (cand.crop === entry.crop) score += 6;
    if (cand.type === entry.type) score += 3;
    for (const tag of cand.symptomTags) {
      if (entry.symptomTags.includes(tag)) score += 2;
    }
    return { cand, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.cand);
}

// ---------- Multilingual Fuzzy Search ----------

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip diacritics so "agbado" matches "àgbàdo"
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(' ')
    .filter((w) => w.length >= 2);
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j += 1) prev[j] = j;
  for (let i = 1; i <= m; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j += 1) prev[j] = curr[j];
  }
  return prev[n];
}

function isFuzzyTokenMatch(queryTok: string, targetTok: string): boolean {
  if (targetTok === queryTok) return true;
  if (targetTok.includes(queryTok) && queryTok.length >= 3) return true;
  if (queryTok.length < 4 || targetTok.length < 4) return false;
  if (Math.abs(queryTok.length - targetTok.length) > 2) return false;
  const maxDist = queryTok.length >= 6 ? 2 : 1;
  return editDistance(queryTok, targetTok) <= maxDist;
}

const SYMPTOM_SYNONYMS: Record<CodexSymptomId, string[]> = {
  yellow_leaves: [
    'yellow', 'yellowing', 'yellow leaves', 'pale', 'ofeefee', 'pupa', 'odo', 'rawaya',
  ],
  spots_leaves: [
    'spot', 'spots', 'spots on leaves', 'brown spot', 'black spot', 'ring', 'target', 'lesion',
    'ami', 'ntupo', 'tabo',
  ],
  holes_leaves: [
    'hole', 'holes', 'holes in leaves', 'eaten', 'chewed', 'ragged', 'bored', 'tunnel', 'pinhole',
    'iho', 'oghere', 'rami', 'ramuka',
  ],
  white_powder: [
    'white powder', 'powder', 'powdery', 'white dust', 'flour', 'cotton', 'mildew', 'fluffy',
    'iyefun funfun', 'ntu ocha', 'foda fari',
  ],
  wilting: [
    'wilt', 'wilting', 'droop', 'drooping', 'dry', 'dying', 'dead heart', 'collapse',
    'riro', 'gbigbe', 'yankewa', 'bushewa',
  ],
  rotting_roots: [
    'rot', 'rotting', 'rotting root', 'rotting roots', 'rotting tuber', 'soft root', 'foul smell',
    'cracked tuber', 'decay', 'jera', 'ure', 'ruba', 'rubewar',
  ],
  curled_leaves: [
    'curl', 'curled', 'curled leaves', 'twisted', 'wrinkled', 'cupped', 'bunched',
    'ewe to ka', 'kpukotara', 'murde', 'murdewa',
  ],
  small_fruits: [
    'small fruit', 'small fruits', 'tiny fruit', 'small cob', 'small bunch', 'small tuber',
    'stunted', 'empty head', 'eso kekere', 'obere mkpuru', 'kananan',
  ],
};

function detectSymptomsFromQuery(normQuery: string): CodexSymptomId[] {
  if (!normQuery) return [];
  const qTokens = tokenize(normQuery);
  const found: CodexSymptomId[] = [];
  for (const symId of CODEX_SYMPTOMS) {
    const phrases = SYMPTOM_SYNONYMS[symId];
    const matched = phrases.some((p) => {
      const np = normalizeText(p);
      if (np.includes(' ')) {
        return normQuery.includes(np);
      }
      return qTokens.some((qt) => isFuzzyTokenMatch(qt, np));
    });
    if (matched) found.push(symId);
  }
  return found;
}

function getEntryCropNames(crop: CodexCrop): string[] {
  return [
    crop,
    CODEX_UI.en.crops[crop],
    CODEX_UI.yo.crops[crop],
    CODEX_UI.ig.crops[crop],
    CODEX_UI.ha.crops[crop],
  ].map(normalizeText);
}

/**
 * Ranks offline Crop Problem Codex entries by crop, problem name, type, and
 * symptom words across BOTH English and the farmer's chosen language (YO/IG/HA).
 * Forgives common spelling mistakes using edit distance.
 */
export function searchCodex(
  query: string,
  crop?: CodexCrop | string | null,
  options?: CodexSearchOptions,
): CodexEntry[] {
  const normQuery = normalizeText(query || '');
  const qTokens = tokenize(query || '').filter(
    (w) => !['the', 'and', 'for', 'with', 'are', 'my', 'on', 'in', 'of', 'to', 'has', 'have'].includes(w),
  );
  const typeFilter = options?.type && options.type !== 'all' ? options.type : null;
  const symptomFilter = options?.symptom ?? null;
  const lang = options?.language ?? 'en';

  // Resolve explicit crop parameter if it matches one of the 8 crops (EN/YO/IG/HA)
  let resolvedCrop: CodexCrop | null = null;
  if (crop) {
    const nc = normalizeText(String(crop));
    if (nc && nc !== 'all') {
      resolvedCrop =
        CODEX_CROPS.find((c) => getEntryCropNames(c).some((name) => name === nc || nc.includes(name))) ??
        null;
    }
  }

  const detectedSymptoms = detectSymptomsFromQuery(normQuery);
  const activeSymptoms = new Set<CodexSymptomId>([
    ...detectedSymptoms,
    ...(symptomFilter ? [symptomFilter] : []),
  ]);

  const pool = CODEX_ENTRIES.filter((entry) => {
    if (resolvedCrop && entry.crop !== resolvedCrop) return false;
    if (typeFilter && entry.type !== typeFilter) return false;
    if (symptomFilter && !entry.symptomTags.includes(symptomFilter)) return false;
    return true;
  });

  if (!normQuery) {
    return options?.limit ? pool.slice(0, options.limit) : pool;
  }

  const ranked = pool
    .map((entry) => {
      const loc = CODEX_ENTRY_I18N[entry.id];
      const langLoc = lang !== 'en' ? loc?.[lang] : undefined;

      const allCropNames = getEntryCropNames(entry.crop);
      const nameFields = normalizeText(
        [
          entry.name,
          langLoc?.name ?? '',
          loc?.yo?.name ?? '',
          loc?.ig?.name ?? '',
          loc?.ha?.name ?? '',
        ].join(' '),
      );
      const symptomFields = normalizeText(
        [
          entry.symptoms,
          entry.symptomsShort,
          entry.searchKeywords.join(' '),
          langLoc?.symptomsShort ?? '',
          loc?.yo?.symptomsShort ?? '',
          loc?.ig?.symptomsShort ?? '',
          loc?.ha?.symptomsShort ?? '',
        ].join(' '),
      );
      const detailFields = normalizeText(
        [
          entry.type.replace('_', ' '),
          entry.likelyCause,
          entry.firstSteps.join(' '),
          entry.productTypes.join(' '),
          allCropNames.join(' '),
          entry.symptomTags.map((s) => CODEX_UI.en.symptoms[s]).join(' '),
        ].join(' '),
      );

      const nameTokens = tokenize(nameFields);
      const symptomTokens = tokenize(symptomFields);
      const detailTokens = tokenize(detailFields);

      let score = 0;

      // Exact phrase boost
      if (nameFields.includes(normQuery)) score += 20;
      else if (symptomFields.includes(normQuery)) score += 12;

      // Crop mention inside query
      if (allCropNames.some((cname) => cname.length >= 3 && normQuery.includes(cname))) {
        score += 9;
      }

      // Symptom phrase detection boost
      for (const sym of activeSymptoms) {
        if (entry.symptomTags.includes(sym)) {
          score += 10;
        }
      }

      // Token-by-token fuzzy matching
      let matchedTokens = 0;
      for (const qt of qTokens) {
        let tokenScore = 0;
        if (nameTokens.some((nt) => isFuzzyTokenMatch(qt, nt))) {
          tokenScore = Math.max(tokenScore, 8);
        }
        if (allCropNames.some((cn) => tokenize(cn).some((ct) => isFuzzyTokenMatch(qt, ct)))) {
          tokenScore = Math.max(tokenScore, 6);
        }
        if (symptomTokens.some((st) => isFuzzyTokenMatch(qt, st))) {
          tokenScore = Math.max(tokenScore, 5);
        }
        if (detailTokens.some((dt) => isFuzzyTokenMatch(qt, dt))) {
          tokenScore = Math.max(tokenScore, 2);
        }
        if (tokenScore > 0) {
          matchedTokens += 1;
          score += tokenScore;
        }
      }

      // Small bonus for covering all search terms
      if (qTokens.length > 0 && matchedTokens === qTokens.length) {
        score += 6;
      }

      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name));

  const entries = ranked.map((item) => item.entry);
  return options?.limit ? entries.slice(0, options.limit) : entries;
}
