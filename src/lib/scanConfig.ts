import type { Language } from './constants';

export const WEEKLY_SCAN_LIMIT = 150;
export const FAMILY_EXTRA_SCANS = 30;
export const MAX_COMPRESSED_BYTES = 1_000_000;
export const MAX_LONGEST_SIDE = 1280;
export const MAX_THUMBNAIL_BYTES = 200_000;
export const SCAN_TIMEOUT_MS = 30_000;

export type CropOption =
  | 'auto'
  | 'maize'
  | 'cassava'
  | 'tomato'
  | 'pepper'
  | 'yam'
  | 'rice'
  | 'cocoa'
  | 'plantain'
  | 'other';

export const CROP_OPTIONS: CropOption[] = [
  'auto',
  'maize',
  'cassava',
  'tomato',
  'pepper',
  'yam',
  'rice',
  'cocoa',
  'plantain',
  'other',
];

export type ProblemType =
  | 'nutrient deficiency'
  | 'disease'
  | 'pest'
  | 'water stress'
  | 'healthy'
  | 'unclear';

export type ConfidenceLevel = 'low' | 'medium' | 'high';

export type RemedyType =
  | 'fertilizer'
  | 'fungicide'
  | 'insecticide'
  | 'organic'
  | 'cultural practice';

export type ApplyMethod =
  | 'broadcast'
  | 'side-dress'
  | 'ring'
  | 'foliar'
  | 'spray'
  | 'other';

export interface ScanRemedy {
  type: RemedyType;
  active_ingredient: string;
  example_brands: string[];
  how_to_apply: ApplyMethod;
  timing: string;
  typical_dose_range: string;
  label_note: string;
  estimated_cost_naira: string;
  organic_alternative: string;
  nafdac_uncertain?: boolean;
}

export interface ScanAnalysisResult {
  crop_identified: string;
  growth_stage: string;
  problem_name: string;
  problem_type: ProblemType;
  confidence: ConfidenceLevel;
  confidence_reason: string;
  other_possible_causes?: string[];
  visible_symptoms: string[];
  likely_cause: string;
  what_to_do: string[];
  general_advice?: string;
  remedies?: ScanRemedy[];
  warning: string;
  hasMissingDetails?: boolean;
}

export type SampleId = 'maize_nitrogen' | 'tomato_blight' | 'cocoa_healthy';

export interface SampleLeafItem {
  id: SampleId;
  crop: CropOption;
  imageUrl: string;
  results: Record<Language, ScanAnalysisResult>;
}

export const SAMPLE_LEAVES: SampleLeafItem[] = [
  {
    id: 'maize_nitrogen',
    crop: 'maize',
    imageUrl: '/src/assets/images/sample_maize_nitrogen_1797759175118.jpg',
    results: {
      en: {
        crop_identified: 'Maize',
        growth_stage: 'Vegetative stage',
        problem_name: 'Nitrogen deficiency',
        problem_type: 'nutrient deficiency',
        confidence: 'high',
        confidence_reason: 'Clear V-shaped yellowing down the middle vein from the leaf tip.',
        other_possible_causes: [],
        visible_symptoms: [
          'Pale yellow stripe running down the center of the leaf',
          'Outer edges remain greener than the midrib',
          'Yellowing begins near the tip and spreads inward',
        ],
        likely_cause: 'Low nitrogen in the soil, often after heavy rain washes nutrients away.',
        what_to_do: [
          'Check older lower leaves to see if the yellowing is widespread.',
          'Weed around the maize so the crop does not share food with weeds.',
          'Apply a recommended nitrogen fertilizer or compost to moist soil around the base.',
          'Avoid dropping fertilizer directly onto wet leaves.',
        ],
        general_advice: 'Check the plot again after 1 to 2 weeks to see if new leaves grow back deep green.',
        remedies: [
          {
            type: 'fertilizer',
            active_ingredient: 'Urea (46% nitrogen)',
            example_brands: ['Indorama Urea', 'Dangote Urea', 'Notore Urea'],
            how_to_apply: 'side-dress',
            timing: 'Early morning or late afternoon when soil is moist, after weeding.',
            typical_dose_range: '1 to 2 bags (50 kg) per hectare, or 1 bottle-cap to 2 small spoons beside a stand',
            label_note: 'Follow the product label for the exact amount. Cover granules lightly with soil so rain does not wash them away.',
            estimated_cost_naira: '₦38,000 – ₦48,000 per 50 kg bag',
            organic_alternative: 'Well-rotted poultry manure or rich compost worked around the root zone.',
            nafdac_uncertain: false,
          },
          {
            type: 'fertilizer',
            active_ingredient: 'NPK 20-10-10 or NPK 15-15-15',
            example_brands: ['Golden Fertilizer NPK', 'Indorama NPK', 'Notore NPK'],
            how_to_apply: 'ring',
            timing: 'During active vegetative growth when leaves turn pale.',
            typical_dose_range: '2 to 4 bags (50 kg) per hectare, placed in a shallow ring a few fingers from the stem',
            label_note: 'Follow the product label and confirm soil needs with your ADP extension officer.',
            estimated_cost_naira: '₦40,000 – ₦52,000 per 50 kg bag',
            organic_alternative: 'Compost tea or green manure mulch made from legume leaves.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Follow the product label and confirm large-field plans with an extension officer.',
      },
      yo: {
        crop_identified: 'Àgbàdo',
        growth_stage: 'Ìpele ìdàgbàsókè',
        problem_name: 'Àìní nitrogen',
        problem_type: 'nutrient deficiency',
        confidence: 'high',
        confidence_reason: 'Àwọ̀ ofeefee oní-V wà ní àárín ewé láti orí rẹ̀.',
        other_possible_causes: [],
        visible_symptoms: [
          'Ìlà ofeefee láàárín ewé láti orí rẹ̀',
          'Etí ewé ṣì jẹ́ aláwọ̀ ewé',
          'Pupa ń bẹ̀rẹ̀ ní orí ewé ó sì ń tàn sínú',
        ],
        likely_cause: 'Nitrogen kéré nínú ilẹ̀, nígbà míì lẹ́yìn òjò púpọ̀.',
        what_to_do: [
          'Ṣàyẹ̀wò àwọn ewé ìsàlẹ̀ láti mọ̀ bóyá ó tàn ká oko.',
          'Ro koríko yí àgbàdo ká kí koríko má baà gba oúnjẹ rẹ̀.',
          'Fi ajílẹ̀ nitrogen tàbí ajílẹ̀ àdánidá sí ilẹ̀ tó tutù ní ìdí igi.',
          'Má ṣe fi ajílẹ̀ kan ewé tó tutù.',
        ],
        general_advice: 'Tún ṣàyẹ̀wò oko lẹ́yìn ọ̀sẹ̀ kan sí méjì láti rí bóyá ewé tuntun ń dàgbà dáadáa.',
        remedies: [
          {
            type: 'fertilizer',
            active_ingredient: 'Urea (46% nitrogen)',
            example_brands: ['Indorama Urea', 'Dangote Urea', 'Notore Urea'],
            how_to_apply: 'side-dress',
            timing: 'Òwúrọ̀ kùtù tàbí ìrọ̀lẹ́ nígbà tí ilẹ̀ bá tutù, lẹ́yìn ìroko.',
            typical_dose_range: 'Àpò 1 sí 2 (50 kg) fún hektà kan, tàbí ìdè ìgo 1 sí ṣíbí kékeré 2 ní ẹ̀gbẹ́ igi',
            label_note: 'Tẹ̀lé àmì orí ọjà fún iye gan-an. Fi ilẹ̀ bò ó díẹ̀.',
            estimated_cost_naira: '₦38,000 – ₦48,000 fún àpò 50 kg',
            organic_alternative: 'Ìgbẹ́ adìyẹ tó ti jẹrà dáadáa tàbí ajílẹ̀ ewé.',
            nafdac_uncertain: false,
          },
          {
            type: 'fertilizer',
            active_ingredient: 'NPK 20-10-10 tàbí NPK 15-15-15',
            example_brands: ['Golden Fertilizer NPK', 'Indorama NPK', 'Notore NPK'],
            how_to_apply: 'ring',
            timing: 'Nígbà tí àgbàdo bá ń dàgbà tí ewé sì ń ṣe ofeefee.',
            typical_dose_range: 'Àpò 2 sí 4 (50 kg) fún hektà kan, yí igi ká ní ìjìnnà díẹ̀',
            label_note: 'Tẹ̀lé àmì orí ọjà kí o sì bá òṣìṣẹ́ agbẹ̀ ADP sọ̀rọ̀.',
            estimated_cost_naira: '₦40,000 – ₦52,000 fún àpò 50 kg',
            organic_alternative: 'Ajílẹ̀ àdánidá láti ewé ẹ̀wà tàbí koríko tó jẹrà.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Tẹ̀lé àmì orí ọjà kí o sì bá òṣìṣẹ́ agbẹ̀ sọ̀rọ̀.',
      },
      ig: {
        crop_identified: 'Ọka',
        growth_stage: 'Oge uto',
        problem_name: 'Enweghị nitrogen',
        problem_type: 'nutrient deficiency',
        confidence: 'high',
        confidence_reason: 'Akwụkwọ nwere ụcha odo dị ka V site n’ọnụ ya gbadaa etiti.',
        other_possible_causes: [],
        visible_symptoms: [
          'Ahịrị odo n’etiti akwụkwọ ọka',
          'Akụkụ akwụkwọ ka dị akwụkwọ ndụ',
          'Ọcha odo na-amalite n’ọnụ akwụkwọ',
        ],
        likely_cause: 'Nitrogen dị ala n’ala, mgbe ụfọdụ mgbe mmiri ozuzo sachara ala.',
        what_to_do: [
          'Lelee akwụkwọ ndị dị n’ala ma nsogbu ahụ ọ na-agbasa.',
          'Wepụ ahịhịa dị n’akụkụ ọka ka ha ghara iso rie nri ala.',
          'Tinye fatịlaịza nitrogen ma ọ bụ nri ala kwesịrị ekwesị na mkpọrọgwụ.',
          'Emetụla fatịlaịza n’akwụkwọ mmiri.',
        ],
        general_advice: 'Nyochaa ubi ọzọ mgbe izu 1 ma ọ bụ 2 gasịrị ka ị hụ akwụkwọ ọhụrụ.',
        remedies: [
          {
            type: 'fertilizer',
            active_ingredient: 'Urea (46% nitrogen)',
            example_brands: ['Indorama Urea', 'Dangote Urea', 'Notore Urea'],
            how_to_apply: 'side-dress',
            timing: 'Ụtụtụ ma ọ bụ mgbede mgbe ala dị mmiri, mgbe i wepụsịrị ahịhịa.',
            typical_dose_range: 'Akpa 1 ruo 2 (50 kg) n’otu hekta, ma ọ bụ okpu karama 1 ruo obere ngaji 2 n’akụkụ osisi',
            label_note: 'Soro akwụkwọ ngwaahịa maka ọnụọgụ ziri ezi. Jiri nwayọọ kpuchie ya n’ala.',
            estimated_cost_naira: '₦38,000 – ₦48,000 maka akpa 50 kg',
            organic_alternative: 'Nsị ọkụkọ rere nke ọma ma ọ bụ nri ala akwụkwọ.',
            nafdac_uncertain: false,
          },
          {
            type: 'fertilizer',
            active_ingredient: 'NPK 20-10-10 ma ọ bụ NPK 15-15-15',
            example_brands: ['Golden Fertilizer NPK', 'Indorama NPK', 'Notore NPK'],
            how_to_apply: 'ring',
            timing: 'N’oge ọka na-eto mgbe akwụkwọ na-acha odo.',
            typical_dose_range: 'Akpa 2 ruo 4 (50 kg) n’otu hekta, gbaa osisi gburugburu n’ebe dị ntakịrị anya',
            label_note: 'Soro akwụkwọ ngwaahịa ma jụọ onye ọrụ ugbo ADP.',
            estimated_cost_naira: '₦40,000 – ₦52,000 maka akpa 50 kg',
            organic_alternative: 'Nri ala compost e ji akwụkwọ agwa mee.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Soro akwụkwọ ngwaahịa ma jụọ onye ọrụ ugbo maka nnukwu nsogbu.',
      },
      ha: {
        crop_identified: 'Masara',
        growth_stage: 'Matakin girma',
        problem_name: 'Ƙarancin nitrogen',
        problem_type: 'nutrient deficiency',
        confidence: 'high',
        confidence_reason: 'Akwai rawaya mai siffar V a tsakiyar ganye daga ƙarshensa.',
        other_possible_causes: [],
        visible_symptoms: [
          'Layin rawaya a tsakiyar ganyen masara',
          'Gefen ganye yana da launin kore fiye da tsakiyar',
          'Rawaya yana farawa daga ƙarshen ganye',
        ],
        likely_cause: 'Ƙarancin sinadarin nitrogen a ƙasa, musamman bayan ruwan sama mai yawa.',
        what_to_do: [
          'Duba ganyen ƙasa don ganin ko rawayar ta yaɗu.',
          'Yi noman ciyawa don kada ciyawa ta yi tarayya da masara a abincin ƙasa.',
          'Saka takin nitrogen ko takin gargajiya a ƙasa mai danshi a gindin shuka.',
          'Kada ka bari taki ya taɓa ganye mai laima.',
        ],
        general_advice: 'Sake duba gonar bayan mako 1 zuwa 2 don ganin sabbin ganye.',
        remedies: [
          {
            type: 'fertilizer',
            active_ingredient: 'Urea (46% nitrogen)',
            example_brands: ['Indorama Urea', 'Dangote Urea', 'Notore Urea'],
            how_to_apply: 'side-dress',
            timing: 'Da safe ko da yamma lokacin da ƙasa take da danshi, bayan noman ciyawa.',
            typical_dose_range: 'Buhu 1 zuwa 2 (50 kg) ga kowace hekta, ko murfin kwalba 1 zuwa ƙaramin cokali 2 a gefen shuka',
            label_note: 'Bi lakabin samfurin don ainihin adadi. Rufe takin kaɗan da ƙasa.',
            estimated_cost_naira: '₦38,000 – ₦48,000 ga buhun 50 kg',
            organic_alternative: 'Takin kaji da ya ruɓe sosai ko takin gargajiya.',
            nafdac_uncertain: false,
          },
          {
            type: 'fertilizer',
            active_ingredient: 'NPK 20-10-10 ko NPK 15-15-15',
            example_brands: ['Golden Fertilizer NPK', 'Indorama NPK', 'Notore NPK'],
            how_to_apply: 'ring',
            timing: 'A lokacin girman masara idan ganye sun fara rawaya.',
            typical_dose_range: 'Buhu 2 zuwa 4 (50 kg) ga kowace hekta, a zaga gindin shuka nesa kaɗan',
            label_note: 'Bi lakabin samfurin kuma tuntuɓi jami’in gona na ADP.',
            estimated_cost_naira: '₦40,000 – ₦52,000 ga buhun 50 kg',
            organic_alternative: 'Ruwan takin gargajiya ko ganyen wake da ya ruɓe.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Bi lakabin samfurin kuma tuntuɓi jami’in gona idan abin ya yi yawa.',
      },
    },
  },
  {
    id: 'tomato_blight',
    crop: 'tomato',
    imageUrl: '/src/assets/images/sample_tomato_blight_1797759174983.jpg',
    results: {
      en: {
        crop_identified: 'Tomato',
        growth_stage: 'Flowering / fruiting',
        problem_name: 'Early blight',
        problem_type: 'disease',
        confidence: 'medium',
        confidence_reason: 'Brown circular spots with rings and yellow edges match early blight well.',
        other_possible_causes: [
          'Septoria leaf spot (smaller dark spots with grey centers)',
          'Bacterial leaf spot after splashing rain',
        ],
        visible_symptoms: [
          'Dark brown round spots with ring patterns',
          'Yellow halo around the brown spots',
          'Spots appear across the middle of the green leaf',
        ],
        likely_cause: 'Fungal infection favored by warm, damp weather and splashing soil water.',
        what_to_do: [
          'Remove and destroy heavily spotted leaves so the fungus spreads less.',
          'Water at the soil base instead of wetting the leaves.',
          'Keep good spacing between tomato plants for airflow.',
          'Ask a licensed agro-dealer or ADP extension officer about protective sprays.',
        ],
        general_advice: 'Rotate tomatoes with non-solanaceous crops next season to reduce soil fungus.',
        remedies: [
          {
            type: 'fungicide',
            active_ingredient: 'Mancozeb (protective fungicide)',
            example_brands: ['Z-Force', 'Ridomil Gold (with metalaxyl)', 'Dithane M-45'],
            how_to_apply: 'spray',
            timing: 'At first signs of spots, early morning or evening when wind is calm.',
            typical_dose_range: '30 to 50 g per 15 L knapsack sprayer (follow product label)',
            label_note: 'Follow the product label for exact amount and waiting period. Confirm NAFDAC registration before buying.',
            estimated_cost_naira: '₦3,500 – ₦7,500 per pack',
            organic_alternative: 'Copper-based soap spray or strict pruning and mulching around the base.',
            nafdac_uncertain: true,
          },
          {
            type: 'cultural practice',
            active_ingredient: 'Lower-leaf pruning and mulching',
            example_brands: ['Clean dry grass mulch', 'Wooden staking poles'],
            how_to_apply: 'other',
            timing: 'Right away and after heavy rainfall.',
            typical_dose_range: 'Remove badly spotted lower leaves and add 3 to 5 cm dry mulch around the base',
            label_note: 'Carry removed leaves far from the field and wash hands and shears before touching healthy plants.',
            estimated_cost_naira: '₦0 – ₦2,000 (local materials)',
            organic_alternative: 'Stake plants upward so leaves stay dry above the soil.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Wear gloves and follow the product label carefully. Never guess a spray dose.',
      },
      yo: {
        crop_identified: 'Tòmátì',
        growth_stage: 'Ìtànná / èso',
        problem_name: 'Àrùn Early blight',
        problem_type: 'disease',
        confidence: 'medium',
        confidence_reason: 'Àmì pupa-dúdú aláyíká pẹ̀lú etí ofeefee jọ early blight.',
        other_possible_causes: [
          'Àmì ewé Septoria (àmì dúdú kékeré)',
          'Àrùn bakitéríà lẹ́yìn òjò',
        ],
        visible_symptoms: [
          'Àmì dúdú-pupa tó ní òrùka nínú',
          'Ìyíká ofeefee yí àmì náà ká',
          'Àmì wà láàárín ewé aláwọ̀ ewé',
        ],
        likely_cause: 'Fọngasi tó máa ń gbilẹ̀ ní ojú-ọjọ́ tó lọ́wọ́rọ́ tí ó sì tutù.',
        what_to_do: [
          'Ge àwọn ewé tó ti bàjẹ́ kúrò kí o sì pa wọ́n run jìnnà sí oko.',
          'Bomi rin ìdí igi nìkan, má ṣe bomi sori ewé.',
          'Fi ààyè sí àárín àwọn igi tòmátì fún afẹ́fẹ́.',
          'Bá oníṣòwò ajílẹ̀ oníwé-àṣẹ tàbí òṣìṣẹ́ ADP sọ̀rọ̀ nípa oògùn tó yẹ.',
        ],
        general_advice: 'Yí irúgbìn padà lọ́dún tó ń bọ̀ láti dín fọngasi ilẹ̀ kù.',
        remedies: [
          {
            type: 'fungicide',
            active_ingredient: 'Mancozeb (oògùn fọngasi)',
            example_brands: ['Z-Force', 'Ridomil Gold', 'Dithane M-45'],
            how_to_apply: 'spray',
            timing: 'Ní ìbẹ̀rẹ̀ àmì àrùn, ní òwúrọ̀ tàbí ìrọ̀lẹ́ tí afẹ́fẹ́ bá dẹ̀.',
            typical_dose_range: '30 sí 50 g nínú àpò ìfọ́n 15 L (tẹ̀lé àmì orí ọjà)',
            label_note: 'Tẹ̀lé àmì orí ọjà. Rí i dájú pé ó ní ìforúkọsílẹ̀ NAFDAC kí o tó rà á.',
            estimated_cost_naira: '₦3,500 – ₦7,500 fún páàkì kan',
            organic_alternative: 'Oògùn ọṣẹ copper tàbí gígé ewé ìsàlẹ̀.',
            nafdac_uncertain: true,
          },
          {
            type: 'cultural practice',
            active_ingredient: 'Gígé ewé ìsàlẹ̀ àti ìbò ilẹ̀ (mulch)',
            example_brands: ['Koríko gbígbẹ mímọ́', 'Ìgi ìrànlọ́wọ́'],
            how_to_apply: 'other',
            timing: 'Lẹ́sẹ̀kẹsẹ̀ àti lẹ́yìn òjò púpọ̀.',
            typical_dose_range: 'Ge ewé tó bàjẹ́ kúrò kí o sì fi koríko gbígbẹ tó tó 3 sí 5 cm bò ìdí igi',
            label_note: 'Kó ewé tó bàjẹ́ jìnnà sí oko kí o sì fọ ọwọ́ rẹ.',
            estimated_cost_naira: '₦0 – ₦2,000 (ohun èlò àdúgbò)',
            organic_alternative: 'So igi tòmátì mọ́ òpó kí ewé rẹ̀ má bàa kan ilẹ̀.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Wọ aṣọ ààbò kí o sì tẹ̀lé àmì orí ọjà.',
      },
      ig: {
        crop_identified: 'Tomato',
        growth_stage: 'Oge ifuru / mkpụrụ',
        problem_name: 'Early blight (ọrịa akwụkwọ)',
        problem_type: 'disease',
        confidence: 'medium',
        confidence_reason: 'Ntụpọ gburugburu na-acha nchara nwere akụkụ odo yiri early blight.',
        other_possible_causes: [
          'Ntụpọ Septoria (obere ntụpọ ojii)',
          'Ọrịa nje bacteria mgbe mmiri ozuzo fesa ala',
        ],
        visible_symptoms: [
          'Ntụpọ gburugburu ojii na nchara nwere mgbanaka',
          'Ụcha odo gbara ntụpọ ahụ gburugburu',
          'Ntụpọ pụtara n’etiti akwụkwọ',
        ],
        likely_cause: 'Ọrịa fungus na-abịa mgbe ihu igwe dị ọkụ ma dị mmiri.',
        what_to_do: [
          'Wepụ akwụkwọ ndị nwere ọtụtụ ntụpọ ma bibie ha.',
          'Gbaa mmiri n’ala na mkpọrọgwụ, ọ bụghị n’elu akwụkwọ.',
          'Kwe ka ikuku gafere nke ọma n’etiti osisi.',
          'Jụọ onye ọrụ ugbo ADP ma ọ bụ ụlọ ahịa agro-dealer nwere ikike.',
        ],
        general_advice: 'Gbanwee ụdị ihe ọkụkụ n’afọ ọzọ ka ọrịa fungus ghara ịdị n’ala.',
        remedies: [
          {
            type: 'fungicide',
            active_ingredient: 'Mancozeb (ọgwụ fungus)',
            example_brands: ['Z-Force', 'Ridomil Gold', 'Dithane M-45'],
            how_to_apply: 'spray',
            timing: 'Mgbe ntụpọ bidoro, n’ụtụtụ ma ọ bụ mgbede mgbe ifufe dị jụụ.',
            typical_dose_range: '30 ruo 50 g n’ime sprayer 15 L (soro akwụkwọ ngwaahịa)',
            label_note: 'Soro akwụkwọ ngwaahịa. Kwenye ndebanye aha NAFDAC tupu ị zụta.',
            estimated_cost_naira: '₦3,500 – ₦7,500 maka otu ngwugwu',
            organic_alternative: 'Ncha ọgwụ copper ma ọ bụ ịkpacha akwụkwọ dị n’ala.',
            nafdac_uncertain: true,
          },
          {
            type: 'cultural practice',
            active_ingredient: 'Ịkpacha akwụkwọ ala na itinye ahịhịa nkụ',
            example_brands: ['Ahịhịa nkụ dị ọcha', 'Osisi nkwado'],
            how_to_apply: 'other',
            timing: 'Ugbu a na mgbe nnukwu mmiri ozuzo gasịrị.',
            typical_dose_range: 'Wepụ akwụkwọ mebiri emebi ma tinye ahịhịa nkụ 3 ruo 5 cm gburugburu osisi',
            label_note: 'Wepụ akwụkwọ ahụ n’ubi ma saa aka nke ọma.',
            estimated_cost_naira: '₦0 – ₦2,000 (ihe dị n’ógbè)',
            organic_alternative: 'Kechie osisi tomato n’osisi kwụ ọtọ ka akwụkwọ gharị imetụ ala.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Yiri uwe nchedo ma soro ntuziaka ngwaahịa. Ekwupụtala ọnụọgụ ọgwụ n’amaghị.',
      },
      ha: {
        crop_identified: 'Tumatir',
        growth_stage: 'Matakin fure / ƴaƴa',
        problem_name: 'Early blight (cutar fungus)',
        problem_type: 'disease',
        confidence: 'medium',
        confidence_reason: 'Tabo mai launin ruwan kasa mai zobe da rawaya a gefe yana nuna early blight.',
        other_possible_causes: [
          'Tabon ganyen Septoria (ƙananan tabo baƙi)',
          'Cutar kwayoyin cuta bayan ruwan sama',
        ],
        visible_symptoms: [
          'Tabo mai zagaye da zobe a ciki',
          'Launin rawaya ya kewaye tabon',
          'Tabon ya bayyana a tsakiyar ganye',
        ],
        likely_cause: 'Kwayar cutar fungus da ke son zafi da danshi.',
        what_to_do: [
          'Cire ganyen da suka lalace sosai kuma ka kona ko binne su nesa.',
          'Yi ban ruwa a gindin shuka, ba a kan ganye ba.',
          'Ba da tazara mai kyau tsakanin shuke-shuke don iska.',
          'Tuntuɓi jami’in gona na ADP ko shagon kayan gona mai lasisi.',
        ],
        general_advice: 'Sauya irin amfanin gona a kakar gaba don rage cutar ƙasa.',
        remedies: [
          {
            type: 'fungicide',
            active_ingredient: 'Mancozeb (maganin fungus)',
            example_brands: ['Z-Force', 'Ridomil Gold', 'Dithane M-45'],
            how_to_apply: 'spray',
            timing: 'Da zarar an ga tabo, da safe ko da yamma idan iska ta lafa.',
            typical_dose_range: '30 zuwa 50 g a cikin feshin lita 15 (bi lakabin samfurin)',
            label_note: 'Bi lakabin samfurin. Tabbatar da rijistar NAFDAC kafin saye.',
            estimated_cost_naira: '₦3,500 – ₦7,500 ga fakiti ɗaya',
            organic_alternative: 'Feshin sabulun copper ko cire ganyen ƙasa da sauri.',
            nafdac_uncertain: true,
          },
          {
            type: 'cultural practice',
            active_ingredient: 'Cire ganyen ƙasa da rufe ƙasa da ciyawa',
            example_brands: ['Busasshiyar ciyawa mai tsabta', 'Sandar tallafi'],
            how_to_apply: 'other',
            timing: 'Nan take da kuma bayan ruwan sama mai yawa.',
            typical_dose_range: 'Cire ganyen da suka lalace sannan a shimfiɗa busasshiyar ciyawa 3 zuwa 5 cm a gindin shuka',
            label_note: 'Fitarda ganyen nesa da gona kuma ka wanke hannu sosai.',
            estimated_cost_naira: '₦0 – ₦2,000 (kayan gida)',
            organic_alternative: 'Ɗaura tumatir a sanda don ganye su kasance a bushe.',
            nafdac_uncertain: false,
          },
        ],
        warning: 'Sanya safar hannu da kayan kariya, kuma bi lakabin maganin.',
      },
    },
  },
  {
    id: 'cocoa_healthy',
    crop: 'cocoa',
    imageUrl: '/src/assets/images/sample_cocoa_healthy_1797759174095.jpg',
    results: {
      en: {
        crop_identified: 'Cocoa',
        growth_stage: 'Mature canopy',
        problem_name: 'Healthy leaves',
        problem_type: 'healthy',
        confidence: 'high',
        confidence_reason: 'Leaves are deep green, firm, glossy, and free of spots or chewing damage.',
        other_possible_causes: [],
        visible_symptoms: [
          'Even deep green color across all visible leaves',
          'Clean leaf surfaces with no spots, curling, or holes',
          'Strong vein structure and upright growth',
        ],
        likely_cause: 'No disease, pest, or nutrient stress seen in this photo.',
        what_to_do: [
          'Keep your regular watering, shade, and light pruning schedule.',
          'Check pods and undersides of leaves once a week.',
          'Clear fallen rotten pods away from the farm to stop disease.',
        ],
        general_advice: 'Healthy trees resist disease better. Check again after heavy rains.',
        remedies: [],
        warning: 'No treatment needed right now. Keep watching the farm after heavy rains.',
      },
      yo: {
        crop_identified: 'Kòkó',
        growth_stage: 'Igi tó ti dàgbà',
        problem_name: 'Ewé tó ní ìlera',
        problem_type: 'healthy',
        confidence: 'high',
        confidence_reason: 'Àwọn ewé náà jẹ́ aláwọ̀ ewé dídán, wọn kò sì ní àmì àrùn kankan.',
        other_possible_causes: [],
        visible_symptoms: [
          'Àwọ̀ ewé dọ́gba ó sì dára',
          'Kò sí àmì, ihò, tàbí ìrọ́ lórí ewé',
          'Ewé dúró gbọn-in',
        ],
        likely_cause: 'Kò sí àrùn, kòkòrò, tàbí àìní oúnjẹ tí ó hàn nínú fọ́tò yìí.',
        what_to_do: [
          'Tẹ̀síwájú pẹ̀lú ìtọ́jú ojoojúmọ́ àti ìgérùn igi.',
          'Máa wo ìsàlẹ̀ ewé àti èso lẹ́ẹ̀kan lọ́sẹ̀.',
          'Kó èso tó bàjẹ́ jìnnà sí oko.',
        ],
        general_advice: 'Igi tó ní ìlera máa ń kojú àrùn dáadáa. Tún ṣàyẹ̀wò lẹ́yìn òjò púpọ̀.',
        remedies: [],
        warning: 'Kò nílò oògùn kankan báyìí.',
      },
      ig: {
        crop_identified: 'Koko',
        growth_stage: 'Osisi toro eto',
        problem_name: 'Akwụkwọ dị mma',
        problem_type: 'healthy',
        confidence: 'high',
        confidence_reason: 'Akwụkwọ dị akwụkwọ ndụ miri emi, na-enwu gbaa, enweghị ntụpọ ma ọ bụ ahụhụ.',
        other_possible_causes: [],
        visible_symptoms: [
          'Agba akwụkwọ ndụ ziri ezi n’akwụkwọ niile',
          'Enweghị ntụpọ, oghere ma ọ bụ ịgbaji',
          'Akwụkwọ siri ike',
        ],
        likely_cause: 'Ọ dịghị ọrịa ma ọ bụ ahụhụ a hụrụ na foto a.',
        what_to_do: [
          'Gaa n’ihu na nlekọta, ndo, na ịkpacha alaka.',
          'Lelee okpuru akwụkwọ otu ugboro n’izu.',
          'Wepụ mkpụrụ rere ure n’ubi.',
        ],
        general_advice: 'Osisi dị mma na-eguzogide ọrịa nke ọma. Lelee ọzọ mgbe nnukwu mmiri ozuzo gasịrị.',
        remedies: [],
        warning: 'Ọ dịghị ọgwụ achọrọ ugbu a.',
      },
      ha: {
        crop_identified: 'Koko',
        growth_stage: 'Bishiyar da ta girma',
        problem_name: 'Ganye mai lafiya',
        problem_type: 'healthy',
        confidence: 'high',
        confidence_reason: 'Ganyen yana da kore mai zurfi da kyalli ba tare da tabo ko kwari ba.',
        other_possible_causes: [],
        visible_symptoms: [
          'Launin kore iri ɗaya a kan dukkan ganyayyaki',
          'Babu tabo, rami, ko murɗewa',
          'Ganyen yana tsaye da ƙarfi',
        ],
        likely_cause: 'Babu cuta, kwari, ko ƙarancin abinci da aka gani a wannan hoto.',
        what_to_do: [
          'Ci gaba da kulawa da bishiyoyinka kamar yadda aka saba.',
          'Duba ƙasan ganye sau ɗaya a mako.',
          'Cire ƴaƴan da suka ruɓe daga gona.',
        ],
        general_advice: 'Bishiya mai lafiya tana jure cuta sosai. Sake dubawa bayan ruwan sama.',
        remedies: [],
        warning: 'Ba a buƙatar kowane magani yanzu.',
      },
    },
  },
];
