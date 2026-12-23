import type { Language } from './constants';

export interface CodexUiStrings {
  titleBefore: string;
  titleHighlight: string;
  subtitle: string;
  back: string;
  searchPlaceholder: string;
  searchLabel: string;
  clearSearch: string;
  allCrops: string;
  cropsHeading: string;
  filterAll: string;
  filterDisease: string;
  filterPest: string;
  filterNutrient: string;
  filterWaterWeather: string;
  symptomHelperTitle: string;
  symptomHelperNote: string;
  resultsCount: string;
  draftBadge: string;
  draftNote: string;
  noMatchTitle: string;
  noMatchHint: string;
  errorTitle: string;
  errorBody: string;
  tryAgain: string;
  loadingText: string;
  secWhatYouSee: string;
  secLikelyCause: string;
  secFirstSteps: string;
  secWhatNotToDo: string;
  secPrevention: string;
  secAskOfficer: string;
  secProductTypes: string;
  followLabelNote: string;
  noChemicalNote: string;
  relatedHeading: string;
  btnListen: string;
  btnStopListening: string;
  btnScanCrop: string;
  btnAskVoice: string;
  btnSaveRecord: string;
  btnShare: string;
  safetyLine: string;
  savedToRecordMsg: string;
  savedNewRecordMsg: string;
  limitReachedTitle: string;
  limitReachedBody: string;
  shareCopied: string;
  pickRecordTitle: string;
  createNewRecordBtn: string;
  cancelBtn: string;
  recordLimitNote: string;
  scanCodexLinkTitle: string;
  scanCodexOpenBtn: string;
  voiceCodexMatchedTitle: string;
  cropRecordOpenCodexBtn: string;
  crops: Record<
    'maize' | 'rice' | 'cassava' | 'yam' | 'plantain' | 'tomato' | 'pepper' | 'cocoa',
    string
  >;
  symptoms: Record<
    | 'yellow_leaves'
    | 'spots_leaves'
    | 'holes_leaves'
    | 'white_powder'
    | 'wilting'
    | 'rotting_roots'
    | 'curled_leaves'
    | 'small_fruits',
    string
  >;
}

export interface CodexEntryLocalized {
  name: string;
  symptomsShort: string;
  firstStepShort: string;
}

export const CODEX_UI: Record<Language, CodexUiStrings> = {
  en: {
    titleBefore: 'Crop Problem ',
    titleHighlight: 'Codex',
    subtitle: 'Find a crop problem and what to do.',
    back: 'Back',
    searchPlaceholder: 'Search a problem or what you see',
    searchLabel: 'Search crop problems',
    clearSearch: 'Clear',
    allCrops: 'All crops',
    cropsHeading: 'Choose a crop',
    filterAll: 'All',
    filterDisease: 'Disease',
    filterPest: 'Pest',
    filterNutrient: 'Lack of nutrient',
    filterWaterWeather: 'Water or weather',
    symptomHelperTitle: 'What do you see?',
    symptomHelperNote: 'This is a guide, not a sure diagnosis. Check closely or scan a leaf.',
    resultsCount: '{count} problems found',
    draftBadge: 'Draft',
    draftNote: 'Draft: needs expert review',
    noMatchTitle: 'No match. Try other words',
    noMatchHint: 'Tap a symptom below to find likely problems.',
    errorTitle: 'Could not load problems',
    errorBody: 'Something went wrong while opening the guide.',
    tryAgain: 'Try again',
    loadingText: 'Loading crop problem guide...',
    secWhatYouSee: 'What you see',
    secLikelyCause: 'Likely cause',
    secFirstSteps: 'What to do first',
    secWhatNotToDo: 'What not to do',
    secPrevention: 'Prevention',
    secAskOfficer: 'When to ask an extension officer',
    secProductTypes: 'Typical product types (active ingredients)',
    followLabelNote: 'Follow the product label.',
    noChemicalNote: 'No chemical product is normally needed first. Ask an extension officer before spraying.',
    relatedHeading: 'Related problems',
    btnListen: 'Listen',
    btnStopListening: 'Stop',
    btnScanCrop: 'Scan my crop',
    btnAskVoice: 'Ask BEE by voice',
    btnSaveRecord: 'Save to my crop record',
    btnShare: 'Share',
    safetyLine:
      'AI estimate. Follow the product label, wear protective gear, keep children and animals away, and confirm serious cases with an extension officer.',
    savedToRecordMsg: 'Saved to your crop record. ({remaining} of {limit} free records left)',
    savedNewRecordMsg: 'Created a new crop record note. ({remaining} of {limit} free records left)',
    limitReachedTitle: 'Free crop record limit reached',
    limitReachedBody: 'You have used all {limit} free crop record additions. You can still read the Codex for free.',
    shareCopied: 'Summary copied. Ready to paste into WhatsApp.',
    pickRecordTitle: 'Save note to which crop record?',
    createNewRecordBtn: 'Start a new crop record',
    cancelBtn: 'Cancel',
    recordLimitNote: 'Counts as 1 of your {limit} free crop record additions.',
    scanCodexLinkTitle: 'Matching guide in Crop Problem Codex',
    scanCodexOpenBtn: 'Read full guide',
    voiceCodexMatchedTitle: 'Codex guide matches found offline:',
    cropRecordOpenCodexBtn: 'Look up in Codex',
    crops: {
      maize: 'Maize',
      rice: 'Rice',
      cassava: 'Cassava',
      yam: 'Yam',
      plantain: 'Plantain',
      tomato: 'Tomato',
      pepper: 'Pepper',
      cocoa: 'Cocoa',
    },
    symptoms: {
      yellow_leaves: 'Yellow leaves',
      spots_leaves: 'Spots on leaves',
      holes_leaves: 'Holes in leaves',
      white_powder: 'White powder',
      wilting: 'Wilting',
      rotting_roots: 'Rotting roots or tubers',
      curled_leaves: 'Curled leaves',
      small_fruits: 'Small fruits',
    },
  },
  yo: {
    titleBefore: 'Ìwé ìṣòro ',
    titleHighlight: 'irè',
    subtitle: 'Wá ìṣòro ohun ọ̀gbìn àti ohun tí ó yẹ kí o ṣe.',
    back: 'Padà',
    searchPlaceholder: 'Wá ìṣòro tàbí ohun tí o rí',
    searchLabel: 'Wá ìṣòro irè',
    clearSearch: 'Nu',
    allCrops: 'Gbogbo irè',
    cropsHeading: 'Yan irè kan',
    filterAll: 'Gbogbo',
    filterDisease: 'Àrùn',
    filterPest: 'Kòkòrò',
    filterNutrient: 'Àìní oúnjẹ',
    filterWaterWeather: 'Omi tàbí ojú-ọjọ́',
    symptomHelperTitle: 'Kí ni o rí?',
    symptomHelperNote: 'Ìtọ́ni ni èyí, kì í ṣe ìdánilójú. Ṣàyẹ̀wò dáadáa tàbí ya fọ́tò ewé.',
    resultsCount: 'A rí ìṣòro {count}',
    draftBadge: 'Àpẹẹrẹ',
    draftNote: 'Draft: needs expert review',
    noMatchTitle: 'Kò sí ìdáhùn. Gbìyànjú ọ̀rọ̀ míì',
    noMatchHint: 'Tẹ àmì kan nísàlẹ̀ láti rí ìṣòro tó jọ ọ́.',
    errorTitle: 'A ò lè ṣí àtòjọ ìṣòro',
    errorBody: 'Ìṣòro kan ṣẹlẹ̀ nígbà tí a ń ṣí ìwé ìtọ́ni yìí.',
    tryAgain: 'Tún gbìyànjú',
    loadingText: 'Ó ń ṣí ìwé ìṣòro irè...',
    secWhatYouSee: 'Ohun tí o rí',
    secLikelyCause: 'Ohun tó lè fà á',
    secFirstSteps: 'Ohun tí ó yẹ kí o ṣe ní àkọ́kọ́',
    secWhatNotToDo: 'Ohun tí o kò gbọdọ̀ ṣe',
    secPrevention: 'Ìdènà',
    secAskOfficer: 'Ìgbà tí o yẹ kí o bi òṣìṣẹ́ agbẹ̀',
    secProductTypes: 'Irú oògùn tó wọ́pọ̀ (ohun èlò nìkan)',
    followLabelNote: 'Tẹ̀lé àmì orí ọjà.',
    noChemicalNote: 'O ò nílò oògùn kẹ́míkà ní àkọ́kọ́. Bi òṣìṣẹ́ agbẹ̀ kí o tó fọ́n oògùn.',
    relatedHeading: 'Àwọn ìṣòro tó jọ ọ́',
    btnListen: 'Gbọ́',
    btnStopListening: 'Dúró',
    btnScanCrop: 'Ṣàyẹ̀wò irè mi',
    btnAskVoice: 'Bi BEE lóhùn',
    btnSaveRecord: 'Fi pamọ́ sí àkọsílẹ̀ irè',
    btnShare: 'Pín',
    safetyLine:
      'Ìṣirò AI. Tẹ̀lé àmì orí ọjà, wọ aṣọ ààbò, pa á mọ́ kúrò lọ́dọ̀ ọmọdé àti ẹranko, kí o sì bi òṣìṣẹ́ agbẹ̀ fún ìṣòro ńlá.',
    savedToRecordMsg: 'A ti fi pamọ́ sí àkọsílẹ̀ irè rẹ. ({remaining} nínú {limit} ló kù)',
    savedNewRecordMsg: 'A ti ṣẹ̀dá àkọsílẹ̀ irè tuntun. ({remaining} nínú {limit} ló kù)',
    limitReachedTitle: 'Ààlà àkọsílẹ̀ ọ̀fẹ́ ti pé',
    limitReachedBody: 'O ti lo gbogbo àkọsílẹ̀ {limit} ọ̀fẹ́. O ṣì lè ka ìwé yìí lọ́fẹ́.',
    shareCopied: 'A ti daakọ àkópọ̀ náà. O lè lẹ ẹ́ sínú WhatsApp.',
    pickRecordTitle: 'Irú àkọsílẹ̀ irè wo ni kí a fi pamọ́ sí?',
    createNewRecordBtn: 'Bẹ̀rẹ̀ àkọsílẹ̀ irè tuntun',
    cancelBtn: 'Fagilé',
    recordLimitNote: 'Ó máa ka bí 1 nínú {limit} àkọsílẹ̀ irè ọ̀fẹ́.',
    scanCodexLinkTitle: 'Ìtọ́ni tó jọ ọ́ nínú Ìwé ìṣòro irè',
    scanCodexOpenBtn: 'Ka ìtọ́ni kíkún',
    voiceCodexMatchedTitle: 'Ìwé ìṣòro irè rí ìtọ́ni láìsí íntánẹ́ẹ̀tì:',
    cropRecordOpenCodexBtn: 'Wá nínú ìwé ìṣòro',
    crops: {
      maize: 'Àgbàdo',
      rice: 'Ìrẹsì',
      cassava: 'Gbágùdá',
      yam: 'Iṣu',
      plantain: 'Ọ̀gẹ̀dẹ̀ àgbagbà',
      tomato: 'Tòmátì',
      pepper: 'Ata',
      cocoa: 'Kòkó',
    },
    symptoms: {
      yellow_leaves: 'Ewé pupa / ofeefee',
      spots_leaves: 'Àmì lórí ewé',
      holes_leaves: 'Ihò nínú ewé',
      white_powder: 'Ìyẹ̀fun funfun',
      wilting: 'Rírọ̀ / gbígbẹ',
      rotting_roots: 'Gbòngbò tàbí iṣu tó jẹrà',
      curled_leaves: 'Ewé tó ká',
      small_fruits: 'Èso kékeré',
    },
  },
  ig: {
    titleBefore: 'Akwụkwọ nsogbu ',
    titleHighlight: 'ihe ọkụkụ',
    subtitle: 'Chọta nsogbu ihe ọkụkụ na ihe ị ga-eme.',
    back: 'Azụ',
    searchPlaceholder: 'Chọọ nsogbu ma ọ bụ ihe ị hụrụ',
    searchLabel: 'Chọọ nsogbu ihe ọkụkụ',
    clearSearch: 'Hichapụ',
    allCrops: 'Ihe ọkụkụ niile',
    cropsHeading: 'Họrọ ihe ọkụkụ',
    filterAll: 'Niile',
    filterDisease: 'Ọrịa',
    filterPest: 'Ahụhụ',
    filterNutrient: 'Enweghị nri',
    filterWaterWeather: 'Mmiri ma ọ bụ ihu igwe',
    symptomHelperTitle: 'Gịnị ka ị na-ahụ?',
    symptomHelperNote: 'Nke a bụ ntuziaka, ọ bụghị nkwenye. Lelee nke ọma ma ọ bụ see foto akwụkwọ.',
    resultsCount: 'Ahụrụ nsogbu {count}',
    draftBadge: 'Draft',
    draftNote: 'Draft: needs expert review',
    noMatchTitle: 'Enweghị ihe dabara. Nwaa okwu ọzọ',
    noMatchHint: 'Pịa otu ihe ịrịba ama n’okpuru iji hụ nsogbu yiri ya.',
    errorTitle: 'Enweghị ike imeghe ntuziaka',
    errorBody: 'Nsogbu mere mgbe a na-emepe akwụkwọ nsogbu a.',
    tryAgain: 'Nwaa ọzọ',
    loadingText: 'Na-ebudata akwụkwọ nsogbu...',
    secWhatYouSee: 'Ihe ị na-ahụ',
    secLikelyCause: 'Ihe nwere ike ịkpata ya',
    secFirstSteps: 'Ihe ị ga-ebu ụzọ mee',
    secWhatNotToDo: 'Ihe ị na-agaghị eme',
    secPrevention: 'Mgbochi',
    secAskOfficer: 'Mgbe ị ga-ajụ onye ọrụ ugbo',
    secProductTypes: 'Ụdị ọgwụ a na-eji (aha chemical n’ime)',
    followLabelNote: 'Soro akwụkwọ ntuziaka ngwaahịa.',
    noChemicalNote: 'A naghị achọ ọgwụ chemical na mbụ. Jụọ onye ọrụ ugbo tupu ị fesa ọgwụ.',
    relatedHeading: 'Nsogbu ndị yiri ya',
    btnListen: 'Gee ntị',
    btnStopListening: 'Kwụsị',
    btnScanCrop: 'Nyochaa ihe ọkụkụ m',
    btnAskVoice: 'Jụọ BEE n’olu',
    btnSaveRecord: 'Chekwaa na ndekọ ihe ọkụkụ',
    btnShare: 'Kesaa',
    safetyLine:
      'Ntule AI. Soro akwụkwọ ngwaahịa, yiri uwe nchedo, debe ya ebe ụmụaka na anụmanụ agaghị eru, ma jụọ onye ọrụ ugbo maka nnukwu nsogbu.',
    savedToRecordMsg: 'Echekwara na ndekọ ihe ọkụkụ gị. ({remaining} n’ime {limit} fọdụrụ)',
    savedNewRecordMsg: 'Emepụtara ndekọ ihe ọkụkụ ọhụrụ. ({remaining} n’ime {limit} fọdụrụ)',
    limitReachedTitle: 'Oke ndekọ efu ezuola',
    limitReachedBody: 'I jirila ndekọ {limit} efu niile. Ị ka nwere ike ịgụ akwụkwọ a n’efu.',
    shareCopied: 'Edepụtaghachila nkọwa ahụ. Ị nwere ike itinye ya na WhatsApp.',
    pickRecordTitle: 'Kedu ndekọ ihe ọkụkụ ka a ga-echekwa ya?',
    createNewRecordBtn: 'Malite ndekọ ihe ọkụkụ ọhụrụ',
    cancelBtn: 'Kagbuo',
    recordLimitNote: 'Ọ na-agụ dị ka 1 n’ime ndekọ {limit} efu.',
    scanCodexLinkTitle: 'Ntuziaka dabara na Akwụkwọ nsogbu',
    scanCodexOpenBtn: 'Gụọ ntuziaka niile',
    voiceCodexMatchedTitle: 'Akwụkwọ nsogbu chọtara ndị dabara:',
    cropRecordOpenCodexBtn: 'Chọọ na Akwụkwọ nsogbu',
    crops: {
      maize: 'Ọka',
      rice: 'Osikapa',
      cassava: 'Akpụ',
      yam: 'Ji',
      plantain: 'Ọgede jioko',
      tomato: 'Tomato',
      pepper: 'Ose',
      cocoa: 'Koko',
    },
    symptoms: {
      yellow_leaves: 'Akwụkwọ odo',
      spots_leaves: 'Ntụpọ n’akwụkwọ',
      holes_leaves: 'Oghere n’akwụkwọ',
      white_powder: 'Ntụ ọcha',
      wilting: 'Ịla n’iyi / ịkpọ nkụ',
      rotting_roots: 'Mkpọrọgwụ ma ọ bụ ji rere ure',
      curled_leaves: 'Akwụkwọ kpụkọtara',
      small_fruits: 'Obere mkpụrụ',
    },
  },
  ha: {
    titleBefore: 'Littafin matsalolin ',
    titleHighlight: 'gona',
    subtitle: 'Nemo matsalar amfanin gona da abin da za ka yi.',
    back: 'Baya',
    searchPlaceholder: 'Nemo matsala ko abin da ka gani',
    searchLabel: 'Nemo matsalolin amfanin gona',
    clearSearch: 'Goge',
    allCrops: 'Dukkan amfanin gona',
    cropsHeading: 'Zaɓi amfanin gona',
    filterAll: 'Duka',
    filterDisease: 'Cuta',
    filterPest: 'Kwari',
    filterNutrient: 'Ƙarancin abinci',
    filterWaterWeather: 'Ruwa ko yanayi',
    symptomHelperTitle: 'Me ka gani?',
    symptomHelperNote: 'Wannan jagora ne, ba tabbaci ba. Duba sosai ko ɗauki hoton ganye.',
    resultsCount: 'An samo matsaloli {count}',
    draftBadge: 'Draft',
    draftNote: 'Draft: needs expert review',
    noMatchTitle: 'Babu wanda ya dace. Gwada wasu kalmomi',
    noMatchHint: 'Danna alama a ƙasa don ganin matsaloli masu kama.',
    errorTitle: 'Ba a iya buɗe jagorar ba',
    errorBody: 'Wata matsala ta faru yayin buɗe wannan littafi.',
    tryAgain: 'Sake gwadawa',
    loadingText: 'Ana buɗe littafin matsaloli...',
    secWhatYouSee: 'Abin da kake gani',
    secLikelyCause: 'Abin da zai iya haddasawa',
    secFirstSteps: 'Abin da za ka fara yi',
    secWhatNotToDo: 'Abin da ba za ka yi ba',
    secPrevention: 'Rigakafi',
    secAskOfficer: 'Lokacin da za ka tambayi jami’in gona',
    secProductTypes: 'Nau’in magani (sinadarin ciki kawai)',
    followLabelNote: 'Bi lakabin samfurin.',
    noChemicalNote: 'Ba a saba buƙatar sinadari da farko ba. Tambayi jami’in gona kafin feshi.',
    relatedHeading: 'Matsaloli masu alaƙa',
    btnListen: 'Saurara',
    btnStopListening: 'Tsaya',
    btnScanCrop: 'Bincika amfanin gonata',
    btnAskVoice: 'Tambayi BEE da murya',
    btnSaveRecord: 'Ajiye a tarihin shuka',
    btnShare: 'Raba',
    safetyLine:
      'Ƙiyasin AI. Bi lakabin samfurin, sanya kayan kariya, nisantar da yara da dabbobi, kuma tabbatar da manyan matsaloli da jami’in gona.',
    savedToRecordMsg: 'An ajiye a tarihin shukarka. ({remaining} cikin {limit} sun rage)',
    savedNewRecordMsg: 'An ƙirƙiri sabon tarihin shuka. ({remaining} cikin {limit} sun rage)',
    limitReachedTitle: 'Iyakar ajiyar kyauta ta cika',
    limitReachedBody: 'Ka gama amfani da ajiya {limit} na kyauta. Har yanzu za ka iya karanta littafin kyauta.',
    shareCopied: 'An kwafi taƙaitaccen bayani. Za ka iya sawa a WhatsApp.',
    pickRecordTitle: 'Wane tarihin shuka za a ajiye?',
    createNewRecordBtn: 'Fara sabon tarihin shuka',
    cancelBtn: 'Soke',
    recordLimitNote: 'Yana ƙidayawa a matsayin 1 cikin {limit} na kyauta.',
    scanCodexLinkTitle: 'Jagora mai dacewa a Littafin matsaloli',
    scanCodexOpenBtn: 'Karanta cikakken jagora',
    voiceCodexMatchedTitle: 'Littafin matsaloli ya samo abin da ya dace:',
    cropRecordOpenCodexBtn: 'Duba a Littafin matsaloli',
    crops: {
      maize: 'Masara',
      rice: 'Shinkafa',
      cassava: 'Rogo',
      yam: 'Doya',
      plantain: 'Ayaba mai girki',
      tomato: 'Tumatir',
      pepper: 'Barkono',
      cocoa: 'Koko',
    },
    symptoms: {
      yellow_leaves: 'Ganye rawaya',
      spots_leaves: 'Tabo a ganye',
      holes_leaves: 'Rami a ganye',
      white_powder: 'Foda fari',
      wilting: 'Yankewa / bushewa',
      rotting_roots: 'Ruɓaɓɓen saiwa ko doya',
      curled_leaves: 'Ganye masu murɗewa',
      small_fruits: 'Ƙananan ƴaƴa',
    },
  },
};

/**
 * Short natural translations of problem name, main symptoms, and first safe step
 * for all 40 offline Codex entries across YO, IG, and HA (EN uses canonical data).
 */
export const CODEX_ENTRY_I18N: Record<string, Partial<Record<Exclude<Language, 'en'>, CodexEntryLocalized>>> = {
  // ---- MAIZE ----
  'maize-fall-armyworm': {
    yo: {
      name: 'Kòkòrò àgbàdo (Fall armyworm)',
      symptomsShort: 'Ihò nínú ewé àárín àti ìdọ̀tí bí ìyẹ̀fun igi lórí ewé tuntun.',
      firstStepShort: 'Ṣàyẹ̀wò ìdí ewé àárín ní àárọ̀ kí o sì mú àwọn kòkòrò tó bá hàn.',
    },
    ig: {
      name: 'Ahụhụ Fall armyworm',
      symptomsShort: 'Oghere n’akwụkwọ etiti ọka na ntụ dị ka ntụ osisi n’ime akwụkwọ ọhụrụ.',
      firstStepShort: 'Lelee n’ime akwụkwọ etiti n’ụtụtụ ma wepụ ahụhụ ndị ị hụrụ.',
    },
    ha: {
      name: 'Tsutsar Fall armyworm',
      symptomsShort: 'Ramuka a ganyen tsakiya da datti mai kama da garin itace a kan sabbin ganye.',
      firstStepShort: 'Duba tsakiyar shukar da safe kuma ka cire tsutsotsin da ka gani.',
    },
  },
  'maize-nitrogen-deficiency': {
    yo: {
      name: 'Àìní nitrogen',
      symptomsShort: 'Àwọ̀ ofeefee oní-V wà láàárín àwọn ewé àtijọ́ ní ìsàlẹ̀.',
      firstStepShort: 'Ro koríko yí àgbàdo ká kí o sì fi ajílẹ̀ nitrogen sí ilẹ̀ tó tutù.',
    },
    ig: {
      name: 'Enweghị nitrogen',
      symptomsShort: 'Ụcha odo dị ka V site n’ọnụ akwụkwọ ochie gbadaa n’etiti.',
      firstStepShort: 'Wepụ ahịhịa ma tinye fatịlaịza nitrogen n’ala dị mmiri.',
    },
    ha: {
      name: 'Ƙarancin nitrogen',
      symptomsShort: 'Rawaya mai siffar V tana farawa daga ƙarshen tsofaffin ganyen ƙasa.',
      firstStepShort: 'Yi noman ciyawa sannan ka saka takin nitrogen a ƙasa mai danshi.',
    },
  },
  'maize-streak-virus': {
    yo: {
      name: 'Àrùn ìlà ewé àgbàdo (Maize streak)',
      symptomsShort: 'Ìlà funfun tàbí ofeefee gígùn wà ní ojú ewé, igi kò sì dàgbà.',
      firstStepShort: 'Fa àwọn igi tó bàjẹ́ jù ní ìbẹ̀rẹ̀ kí o sì pa àwọn ewé náà run.',
    },
    ig: {
      name: 'Ọrịa akara ọka (Maize streak)',
      symptomsShort: 'Ogologo ahịrị ọcha ma ọ bụ odo n’elu akwụkwọ, osisi na-eto nwayọọ.',
      firstStepShort: 'Fopụta obere osisi mebiri emebi n’oge ma bibie ha.',
    },
    ha: {
      name: 'Cutar layukan masara (Streak virus)',
      symptomsShort: 'Dogayen layuka farare ko rawaya a ganye, shukar ba ta girma sosai.',
      firstStepShort: 'Cire ƙananan shuke-shuken da cutar ta kama da wuri kuma ka nisanta su.',
    },
  },
  'maize-leaf-blight': {
    yo: {
      name: 'Àrùn gbígbẹ ewé àgbàdo (Leaf blight)',
      symptomsShort: 'Àmì gígùn pupa-dúdú tó dàbí ojú ọkọ̀ lórí ewé ìsàlẹ̀.',
      firstStepShort: 'Ge àwọn ewé tó ti gbẹ jù kí o sì ṣàkóso omi kí afẹ́fẹ́ lè wọlé.',
    },
    ig: {
      name: 'Ọrịa akwụkwọ kpọrọ nkụ (Leaf blight)',
      symptomsShort: 'Ogologo ntụpọ nchara dị ka ụgbọ n’elu akwụkwọ ala.',
      firstStepShort: 'Wepụ akwụkwọ mebiri emebi ma kwe ka ikuku gafere nke ọma.',
    },
    ha: {
      name: 'Cutar bushewar ganyen masara (Leaf blight)',
      symptomsShort: 'Dogayen tabo ruwan kasa a tsofaffin ganyen ƙasa.',
      firstStepShort: 'Cire ganyen da suka lalace sosai kuma ka ba shuka tazara don iska.',
    },
  },
  'maize-stem-borer': {
    yo: {
      name: 'Kòkòrò tó ń lu igi àgbàdo (Stem borer)',
      symptomsShort: 'Ìlà ihò lórí ewé àti ewé àárín tó ti rọ̀ (dead heart).',
      firstStepShort: 'Ge àwọn igi tí kòkòrò ti lu kí o sì fi àwọn kòkòrò náà ṣòfò jìnnà.',
    },
    ig: {
      name: 'Ahụhụ na-egwu ogwe ọka (Stem borer)',
      symptomsShort: 'Ahịrị oghere n’akwụkwọ na akwụkwọ etiti kpọrọ nkụ.',
      firstStepShort: 'Bipụ osisi nwere ahụhụ ma wepụ ha n’ubi.',
    },
    ha: {
      name: 'Tsutsar mai huda karan masara (Stem borer)',
      symptomsShort: 'Layin ramuka a ganye da ganyen tsakiya mai bushewa.',
      firstStepShort: 'Yanke ƙananan karukan da suka kamu da wuri ka fitar da su daga gona.',
    },
  },

  // ---- RICE ----
  'rice-blast': {
    yo: {
      name: 'Àrùn Rice blast',
      symptomsShort: 'Àmì bí àyíká olóri mẹ́ta pẹ̀lú àárín ewé gréè lórí ewé ìrẹsì.',
      firstStepShort: 'Má ṣe fi ajílẹ̀ nitrogen púpọ̀ sí oko, kí o sì ṣàyẹ̀wò bí àrùn náà ṣe tàn.',
    },
    ig: {
      name: 'Ọrịa Rice blast',
      symptomsShort: 'Ntụpọ dị ka dayamọnd nwere etiti ntụ n’akwụkwọ osikapa.',
      firstStepShort: 'Kwụsị itinye nitrogen gabiga ókè ma lelee etu ọ si agbasa.',
    },
    ha: {
      name: 'Cutar Rice blast',
      symptomsShort: 'Tabo mai siffar lu’u-lu’u da tsakiya mai launin toka a ganyen shinkafa.',
      firstStepShort: 'Rage takin nitrogen kuma ka riƙa duba ko cutar tana yaɗuwa.',
    },
  },
  'rice-bacterial-blight': {
    yo: {
      name: 'Àrùn bakitéríà ìrẹsì',
      symptomsShort: 'Etí ewé di ofeefee lẹ́yìn náà ó di funfun gbígbẹ láti orí ewé.',
      firstStepShort: 'Ma wọ oko nígbà tí ewé bá tutù kí àrùn má bàa tàn.',
    },
    ig: {
      name: 'Ọrịa bacteria akwụkwọ osikapa',
      symptomsShort: 'Akụkụ akwụkwọ na-acha odo wee kpọọ nkụ site n’ọnụ ya.',
      firstStepShort: 'Zere ịga n’ubi mgbe akwụkwọ dị mmiri ka ọ ghara ịgbasa.',
    },
    ha: {
      name: 'Cutar bacteria ta ganyen shinkafa',
      symptomsShort: 'Gefen ganye yana zama rawaya sannan ya bushe daga ƙarshe.',
      firstStepShort: 'Guji shiga gona idan ganye suna da laima don kada cutar ta yaɗu.',
    },
  },
  'rice-yellow-mottle': {
    yo: {
      name: 'Àrùn ofeefee ìrẹsì (RYMV)',
      symptomsShort: 'Ewé di pupa-ofeefee pẹ̀lú àmì aláwọ̀ ewé, igi sì dín kù.',
      firstStepShort: 'Fa àwọn igi tó hàn pẹ̀lú àmì yìí kí o sì fọ ọwọ́ àti irinṣẹ́.',
    },
    ig: {
      name: 'Ọrịa odo osikapa (RYMV)',
      symptomsShort: 'Akwụkwọ na-acha odo na akwụkwọ ndụ, osisi na-adị mkpụmkpụ.',
      firstStepShort: 'Fopụta osisi mebiri emebi ma saa ngwa ọrụ gị.',
    },
    ha: {
      name: 'Cutar rawayar shinkafa (RYMV)',
      symptomsShort: 'Ganye suna yin rawaya mai ɗigo-ɗigo kore kuma shuka tana raguwa.',
      firstStepShort: 'Cire shuke-shuken da suka kamu kuma ka wanke kayan aiki.',
    },
  },
  'rice-stem-borer': {
    yo: {
      name: 'Kòkòrò igi ìrẹsì (Stem borer)',
      symptomsShort: 'Ewé àárín gbẹ tàbí orí èso funfun tí kò ní hóró.',
      firstStepShort: 'Ge àwọn igi tó ti rọ̀ sí ìsàlẹ̀ kí o sì kó àwọn ìyókù kúrò lẹ́yìn ìkórè.',
    },
    ig: {
      name: 'Ahụhụ ogwe osikapa',
      symptomsShort: 'Akwụkwọ etiti kpọrọ nkụ ma ọ bụ isi osikapa ọcha na-enweghị mkpụrụ.',
      firstStepShort: 'Wepụ ogwe mebiri emebi ma hichaa ubi mgbe e wuchara.',
    },
    ha: {
      name: 'Tsutsar karan shinkafa',
      symptomsShort: 'Ganyen tsakiya ya bushe ko kuma kan shinkafa fari marar ƙwaya.',
      firstStepShort: 'Cire shukar da ta bushe kuma ka gyara gona bayan girbi.',
    },
  },
  'rice-iron-deficiency': {
    yo: {
      name: 'Àìní iron / oúnjẹ ìrẹsì',
      symptomsShort: 'Ewé tuntun lókè di ofeefee ní àárín iṣan ewé.',
      firstStepShort: 'Ṣàyẹ̀wò omi àti ìdọ̀tí ilẹ̀, kí o sì bi òṣìṣẹ́ agbẹ̀ fún àyẹ̀wò ilẹ̀.',
    },
    ig: {
      name: 'Enweghị iron n’osikapa',
      symptomsShort: 'Akwụkwọ ọhụrụ dị n’elu na-acha odo n’etiti akwara ha.',
      firstStepShort: 'Lelee mmiri na ala, ma jụọ onye ọrụ ugbo maka nyocha ala.',
    },
    ha: {
      name: 'Ƙarancin sinadarin iron a shinkafa',
      symptomsShort: 'Sabbin ganye a sama suna zama rawaya a tsakanin jijiyoyi.',
      firstStepShort: 'Duba yanayin ruwa da ƙasa kuma ka tuntuɓi jami’in gona.',
    },
  },

  // ---- CASSAVA ----
  'cassava-mosaic-disease': {
    yo: {
      name: 'Àrùn mosaic gbágùdá',
      symptomsShort: 'Ewé ni àmì ofeefee àti aláwọ̀ ewé, ó ká ó sì kéré.',
      firstStepShort: 'Ma lo igi gbágùdá láti orí igi tó ní àrùn yìí fún gbígbin.',
    },
    ig: {
      name: 'Ọrịa mosaic akpụ',
      symptomsShort: 'Akwụkwọ nwere ụcha odo na akwụkwọ ndụ, kpụkọtara ma dị ntakịrị.',
      firstStepShort: 'Egbula osisi akpụ na-arịa ọrịa a maka ịkụ ọzọ.',
    },
    ha: {
      name: 'Cutar mosaic ta rogo',
      symptomsShort: 'Ganye suna da rawaya da kore, sun murɗe kuma sun ƙanƙance.',
      firstStepShort: 'Kada ka yanke itacen rogo mai wannan cutar don shukawa.',
    },
  },
  'cassava-brown-streak': {
    yo: {
      name: 'Àrùn ìjẹrà gbágùdá (Brown streak)',
      symptomsShort: 'Ewé pẹ́rẹ́ pupa àti ìlà dúdú nínú gbòngbò gbágùdá.',
      firstStepShort: 'Fa igi tó bàjẹ́ kúrò lẹ́yìn ìkórè kí o sì yan igi tó mọ́.',
    },
    ig: {
      name: 'Ọrịa akpụ brown streak',
      symptomsShort: 'Ntụpọ odo n’akwụkwọ ochie na ahịrị nchara n’ime akpụ.',
      firstStepShort: 'Wepụ osisi mebiri emebi ma jiri ụdị osisi dị mma.',
    },
    ha: {
      name: 'Cutar brown streak ta rogo',
      symptomsShort: 'Rawaya a tsofaffin ganye da ruɓa mai ruwan kasa a cikin rogo.',
      firstStepShort: 'Cire itatuwan da suka lalace kuma ka zaɓi tsiron rogo mai lafiya.',
    },
  },
  'cassava-green-mite': {
    yo: {
      name: 'Kòkòrò Green mite gbágùdá',
      symptomsShort: 'Àmì ofeefee kékeré lórí ewé tuntun lókè, ewé sì dín kù.',
      firstStepShort: 'Ṣàyẹ̀wò ìsàlẹ̀ ewé ní ìgbà ẹ̀ẹ̀rùn kí o sì máa bomi rin oko bí ó bá ṣeé ṣe.',
    },
    ig: {
      name: 'Ahụhụ green mite akpụ',
      symptomsShort: 'Obere ntụpọ odo n’akwụkwọ ọhụrụ dị n’elu n’oge ọkọchị.',
      firstStepShort: 'Lelee okpuru akwụkwọ mgbe ọkọchị dị ma chekwaa mmiri ala.',
    },
    ha: {
      name: 'Ƙaramin kwarin green mite a rogo',
      symptomsShort: 'Ƙananan ɗigo rawaya a kan sabbin ganye musamman a lokacin rani.',
      firstStepShort: 'Duba ƙasan ganyen rogo lokacin rani kuma ka kula da danshin ƙasa.',
    },
  },
  'cassava-mealybug': {
    yo: {
      name: 'Kòkòrò funfun gbágùdá (Mealybug)',
      symptomsShort: 'Ohun funfun bí òwú lórí orí igi àti ewé tó ká papọ̀.',
      firstStepShort: 'Ge orí igi tó ní kòkòrò funfun jù kí o sì gbé e jìnnà.',
    },
    ig: {
      name: 'Ahụhụ mealybug akpụ',
      symptomsShort: 'Ihe ọcha dị ka ogho n’elu osisi na akwụkwọ kpụkọtara.',
      firstStepShort: 'Bipụ isi osisi ebe ahụhụ ọcha gbakọtara ma wepụ ha.',
    },
    ha: {
      name: 'Farin kwarin mealybug a rogo',
      symptomsShort: 'Fari mai kama da auduga a kan itace da ganye masu murɗewa.',
      firstStepShort: 'Yanke ƙarshen reshen da kwarin ya cika kuma ka fitar da shi.',
    },
  },
  'cassava-root-rot': {
    yo: {
      name: 'Ìjẹrà gbòngbò gbágùdá',
      symptomsShort: 'Ewé rọ̀, gbòngbò sì rọ̀ ó ní òórùn burúkú ní ilẹ̀ olómi.',
      firstStepShort: 'Fa àwọn igi tó jẹrà kúrò kí o sì ṣe ọ̀nà fún omi láti ṣàn jáde.',
    },
    ig: {
      name: 'Ọrịa ure mkpọrọgwụ akpụ',
      symptomsShort: 'Akwụkwọ na-ala n’iyi, mkpọrọgwụ na-adị nro ma na-esi isi.',
      firstStepShort: 'Wepụ osisi rere ure ma mee ka mmiri si n’ubi pụọ.',
    },
    ha: {
      name: 'Ruɓewar saiwar rogo',
      symptomsShort: 'Ganye suna yankewa kuma saiwar tana laushi da wari a ƙasa mai ruwa.',
      firstStepShort: 'Cire itatuwan da suka ruɓe kuma ka gyara magudanar ruwa.',
    },
  },

  // ---- YAM ----
  'yam-anthracnose': {
    yo: {
      name: 'Àrùn Anthracnose iṣu',
      symptomsShort: 'Àmì dúdú lórí ewé àti okùn iṣu, ewé sì máa ń gbẹ lẹ́yìn òjò.',
      firstStepShort: 'Ge ewé tó ti dúdú jù kí o sì gbìyànjú kí okùn iṣu wà lókè òpó.',
    },
    ig: {
      name: 'Ọrịa Anthracnose ji',
      symptomsShort: 'Ntụpọ ojii n’akwụkwọ na eriri ji, akwụkwọ na-akpọ nkụ mgbe mmiri zoro.',
      firstStepShort: 'Wepụ akwụkwọ ojii ma kwado eriri ji n’elu osisi.',
    },
    ha: {
      name: 'Cutar Anthracnose ta doya',
      symptomsShort: 'Baƙin tabo a ganye da igiyar doya, ganye suna bushewa bayan ruwa.',
      firstStepShort: 'Cire ganyen da suka yi baƙi kuma ka ɗora igiyar doya a kan sanda.',
    },
  },
  'yam-mosaic-virus': {
    yo: {
      name: 'Àrùn mosaic iṣu',
      symptomsShort: 'Àwọ̀ ewé dọ̀tọ̀ pẹ̀lú ìlà ofeefee, ewé sì ká.',
      firstStepShort: 'Sàmì sí igi tó ní àrùn kí o má bàa lo iṣu rẹ̀ fún irúgbìn ọdún tó ń bọ̀.',
    },
    ig: {
      name: 'Ọrịa mosaic ji',
      symptomsShort: 'Akwụkwọ nwere ahịrị odo na akwụkwọ ndụ, osisi adịghị eto.',
      firstStepShort: 'Kaa osisi ahụ akara ka ị ghara iji mkpụrụ ya kụọ ọzọ.',
    },
    ha: {
      name: 'Cutar mosaic ta doya',
      symptomsShort: 'Ganye suna da layukan rawaya da kore kuma suna murɗewa.',
      firstStepShort: 'Saka alama a jikin shukar don kada ka yi amfani da ita a matsayin iri.',
    },
  },
  'yam-beetle': {
    yo: {
      name: 'Kòkòrò iṣu (Yam beetle)',
      symptomsShort: 'Ihò gbígbòòrò lórí iṣu nínú ilẹ̀ nígbà ìkórè.',
      firstStepShort: 'Yọ àwọn iṣu tó ní ihò sọ́tọ̀ nígbà tí o bá kórè kí wọ́n má bàa jẹrà.',
    },
    ig: {
      name: 'Ahụhụ ji (Yam beetle)',
      symptomsShort: 'Oghere gburugburu n’ime ji mgbe e gwupụtara ya.',
      firstStepShort: 'Kewaa ji nwere oghere mgbe i gwupụtara ya ka ọ ghara ire ure.',
    },
    ha: {
      name: 'Ƙwaron doya (Yam beetle)',
      symptomsShort: 'Ramuka masu zagaye a jikin doya lokacin girbi.',
      firstStepShort: 'Ware doyar da ke da rami yayin girbi don kada sauran su ruɓe.',
    },
  },
  'yam-tuber-rot': {
    yo: {
      name: 'Ìjẹrà iṣu ní ilé ìpamọ́',
      symptomsShort: 'Iṣu rọ̀, ó ní àmì funfun tàbí pupa níbi ọgbẹ́, ó sì ń rùn.',
      firstStepShort: 'Yọ iṣu tó ti jẹrà kúrò lẹ́sẹ̀kẹsẹ̀ ní ibi ìpamọ́.',
    },
    ig: {
      name: 'Ure ji n’ụlọ nchekwa',
      symptomsShort: 'Ji na-adị nro ma nwee ntụ ọcha ma ọ bụ nchara n’ebe o merụrụ ahụ.',
      firstStepShort: 'Wepụ ji rere ure ozugbo n’ebe nchekwa.',
    },
    ha: {
      name: 'Ruɓewar doya a ma’ajiya',
      symptomsShort: 'Doya tana yin laushi da fari ko kasa a wurin rauni tare da wari.',
      firstStepShort: 'Cire doyar da ta ruɓe nan take daga cikin ma’ajiya.',
    },
  },
  'yam-nematodes': {
    yo: {
      name: 'Kòkòrò ilẹ̀ (Nematode) lórí iṣu',
      symptomsShort: 'Àwọ̀ ara iṣu gbẹ, ó sán ó sì jẹrà díẹ̀ ní ìsàlẹ̀.',
      firstStepShort: 'Ma gbin irú iṣu tó ní àmì sísán yìí nígbà míì.',
    },
    ig: {
      name: 'Nematode n’ime ji',
      symptomsShort: 'Akpụkpọ ji na-agbawa ma na-akpọ nkụ n’okpuru ya.',
      firstStepShort: 'Ejila ji akpụkpọ ya gbara mgbawa kụọ ọzọ.',
    },
    ha: {
      name: 'Tsutsar ƙasa (Nematode) a doya',
      symptomsShort: 'Fatar doya tana tsagewa tana bushewa a ƙasa.',
      firstStepShort: 'Kada ka yi amfani da doyar da fatarta ta tsage don shukawa.',
    },
  },

  // ---- PLANTAIN ----
  'plantain-black-sigatoka': {
    yo: {
      name: 'Àrùn Black Sigatoka',
      symptomsShort: 'Ìlà pupa-dúdú lórí ewé ọ̀gẹ̀dẹ̀ tó máa ń tàn di gbígbẹ.',
      firstStepShort: 'Ge àwọn ewé tó ti dúdú jù kí afẹ́fẹ́ lè gba oko dáadáa.',
    },
    ig: {
      name: 'Ọrịa Black Sigatoka',
      symptomsShort: 'Ahịrị nchara na ojii n’akwụkwọ ọgede na-agbasa.',
      firstStepShort: 'Bipụ akwụkwọ kpọrọ nkụ ka ikuku banye.',
    },
    ha: {
      name: 'Cutar Black Sigatoka',
      symptomsShort: 'Layuka masu ruwan kasa da baƙi a ganyen ayaba da ke busar da su.',
      firstStepShort: 'Yanke ganyen da suka bushe sosai don iska ta shiga.',
    },
  },
  'plantain-banana-weevil': {
    yo: {
      name: 'Kòkòrò ìdí ọ̀gẹ̀dẹ̀ (Weevil)',
      symptomsShort: 'Ihò nínú ìdí igi ọ̀gẹ̀dẹ̀; igi náà rọ̀ ó sì máa ń ṣubú.',
      firstStepShort: 'Ge igi tó ti kú jù kí o sì ṣàyẹ̀wò ìdí rẹ̀ fún ihò kòkòrò.',
    },
    ig: {
      name: 'Ahụhụ ogwe ọgede (Weevil)',
      symptomsShort: 'Oghere n’ụkwụ ọgede na osisi na-ada ngwa ngwa.',
      firstStepShort: 'Bipụ osisi nwụrụ anwụ ma lelee ya maka oghere ahụhụ.',
    },
    ha: {
      name: 'Ƙwaron tushen ayaba (Weevil)',
      symptomsShort: 'Ramuka a gindin ayaba; itacen yana faɗuwa cikin sauƙi.',
      firstStepShort: 'Yanke matattun itatuwa kuma ka duba gindinsu don ramukan kwari.',
    },
  },
  'plantain-bunchy-top': {
    yo: {
      name: 'Àrùn orí ewé ọ̀gẹ̀dẹ̀ (Bunchy top)',
      symptomsShort: 'Ewé tuntun lókè kéré, wọ́n dúró ṣinṣin wọ́n sì ṣù pọ̀.',
      firstStepShort: 'Fa igi náà pẹ̀lú ọmọ rẹ̀ kúrò ní oko kí àrùn má bàa tàn.',
    },
    ig: {
      name: 'Ọrịa isi ọgede (Bunchy top)',
      symptomsShort: 'Akwụkwọ ọhụrụ dị mkpụmkpụ ma gbakọta n’elu osisi.',
      firstStepShort: 'Fopụta osisi ahụ na ụmụ ya niile ka ọrịa ghara ịgbasa.',
    },
    ha: {
      name: 'Cutar tarin ganyen ayaba (Bunchy top)',
      symptomsShort: 'Sabbin ganye suna ƙanƙancewa su taru a sama kamar tsintsiya.',
      firstStepShort: 'Cire itacen tare da ‘ya’yansa don kada cutar ta yaɗu.',
    },
  },
  'plantain-potassium-deficiency': {
    yo: {
      name: 'Àìní potassium',
      symptomsShort: 'Etí àwọn ewé àtijọ́ di ofeefee, èso náà sì kéré.',
      firstStepShort: 'Fi eérú igi díẹ̀ tàbí ajílẹ̀ potassium sí àyíká ìdí igi.',
    },
    ig: {
      name: 'Enweghị potassium',
      symptomsShort: 'Akụkụ akwụkwọ ochie na-acha odo, mkpụrụ na-adị obere.',
      firstStepShort: 'Tinye ntụ osisi ma ọ bụ fatịlaịza potassium gburugburu osisi.',
    },
    ha: {
      name: 'Ƙarancin potassium',
      symptomsShort: 'Gefen tsofaffin ganye yana zama rawaya kuma ƴaƴan suna ƙanƙancewa.',
      firstStepShort: 'Saka tokar itace ko takin potassium a kusa da gindin shuka.',
    },
  },
  'plantain-wind-drought-stress': {
    yo: {
      name: 'Ìdààmú afẹ́fẹ́ àti ọ̀dá',
      symptomsShort: 'Ewé ya sí wẹ́wẹ́, ó rọ̀ ó sì bẹ̀rẹ̀ sí í ṣubú nígbà oòrùn líle.',
      firstStepShort: 'Fi koríko gbígbẹ bò ìdí igi kí o sì so igi náà mọ́ òpó.',
    },
    ig: {
      name: 'Nsogbu ifufe na ọkọchị',
      symptomsShort: 'Akwụkwọ dọwara adọwa, laa n’iyi ma na-adada mgbe ọkọchị dị.',
      firstStepShort: 'Tinye ahịhịa nkụ n’okpuru osisi ma kechie ya n’osisi nkwado.',
    },
    ha: {
      name: 'Matsalar iska da fari',
      symptomsShort: 'Ganye suna yagewa su lanƙwashe a lokacin zafi da iska.',
      firstStepShort: 'Rufe gindin shuka da busasshiyar ciyawa kuma ka tallafa mata da sanda.',
    },
  },

  // ---- TOMATO ----
  'tomato-early-blight': {
    yo: {
      name: 'Àrùn Early blight tòmátì',
      symptomsShort: 'Àmì dúdú-pupa aláyíká tó ní òrùka pẹ̀lú etí ofeefee.',
      firstStepShort: 'Ge ewé ìsàlẹ̀ tó ní àmì jù kí o sì bomi rin ìdí igi nìkan.',
    },
    ig: {
      name: 'Ọrịa Early blight tomato',
      symptomsShort: 'Ntụpọ gburugburu nchara nwere mgbanaka na akụkụ odo.',
      firstStepShort: 'Wepụ akwụkwọ ala mebiri emebi ma gbaa mmiri naanị n’ala.',
    },
    ha: {
      name: 'Cutar Early blight ta tumatir',
      symptomsShort: 'Tabo mai zagaye da zobe a ciki tare da rawaya a gefe.',
      firstStepShort: 'Cire ganyen ƙasa da suka lalace kuma ka yi ban ruwa a gindin shuka kawai.',
    },
  },
  'tomato-late-blight': {
    yo: {
      name: 'Àrùn Late blight tòmátì',
      symptomsShort: 'Àmì olómi dúdú tó ń tàn kíákíá lórí ewé àti èso.',
      firstStepShort: 'Ge àwọn ẹ̀ka tó bàjẹ́ kí o sì pa wọ́n run jìnnà sí oko.',
    },
    ig: {
      name: 'Ọrịa Late blight tomato',
      symptomsShort: 'Ntụpọ mmiri na-acha ojii na-agbasa ngwa ngwa n’akwụkwọ na mkpụrụ.',
      firstStepShort: 'Bipụ alaka mebiri emebi ma bibie ha ebe dị anya.',
    },
    ha: {
      name: 'Cutar Late blight ta tumatir',
      symptomsShort: 'Tabo mai danshi da duhu da ke yaɗuwa da sauri a ganye da ƴaƴa.',
      firstStepShort: 'Yanke rassan da suka kamu kuma ka binne ko kona su nesa.',
    },
  },
  'tomato-bacterial-wilt': {
    yo: {
      name: 'Rírọ̀ bakitéríà tòmátì',
      symptomsShort: 'Igi rọ̀ ní ọ̀sán láìsí àmì ofeefee bó tilẹ̀ jẹ́ pé ilẹ̀ tutù.',
      firstStepShort: 'Fa igi tó rọ̀ pẹ̀lú gbòngbò rẹ̀ kúrò ní oko kí o má bàa tan àrùn.',
    },
    ig: {
      name: 'Ọrịa bacteria na-eme tomato ịla n’iyi',
      symptomsShort: 'Osisi na-ala n’iyi n’ụbọchị ọ bụ ezie na ala dị mmiri.',
      firstStepShort: 'Fopụta osisi ahụ na mkpọrọgwụ ya ma wepụ ha n’ubi.',
    },
    ha: {
      name: 'Bushewar bacteria ta tumatir',
      symptomsShort: 'Shukar tana yankewa da rana duk da cewa ƙasar tana da danshi.',
      firstStepShort: 'Cire shukar tare da saiwarta ka fitar da ita daga gona.',
    },
  },
  'tomato-blossom-end-rot': {
    yo: {
      name: 'Ìjẹrà ìdí èso tòmátì',
      symptomsShort: 'Àmì dúdú tàbí pupa ríró ní ìdí èso tòmátì.',
      firstStepShort: 'Bomi rin igi déédéé kí ilẹ̀ má ṣe gbẹ nígbà míì kí ó sì tutù jù nígbà míì.',
    },
    ig: {
      name: 'Ure isi mkpụrụ tomato',
      symptomsShort: 'Ntụpọ ojii dị larịị n’okpuru mkpụrụ tomato.',
      firstStepShort: 'Gbaa mmiri n’oge kwesịrị ekwesị ka ala ghara ịkpọ nkụ gabiga ókè.',
    },
    ha: {
      name: 'Ruɓewar ƙarshen ƴaƴan tumatir',
      symptomsShort: 'Baƙin tabo mai faɗi a ƙasan ƴaƴan tumatir.',
      firstStepShort: 'Yi ban ruwa akai-akai don kada ƙasa ta bushe sannan ta cika da ruwa.',
    },
  },
  'tomato-leaf-curl': {
    yo: {
      name: 'Ìká ewé tòmátì (Leaf curl)',
      symptomsShort: 'Ewé ká sí òkè, ó le ó sì dín kù, kòkòrò funfun sì lè fò.',
      firstStepShort: 'Ṣàyẹ̀wò ìsàlẹ̀ ewé fún kòkòrò funfun kí o sì fa igi tó bàjẹ́ ní ìbẹ̀rẹ̀.',
    },
    ig: {
      name: 'Ọrịa akwụkwọ tomato kpụkọtara',
      symptomsShort: 'Akwụkwọ na-agbagọ elu, sie ike ma dị ntakịrị.',
      firstStepShort: 'Lelee okpuru akwụkwọ maka ijiji ọcha ma wepụ osisi mebiri emebi.',
    },
    ha: {
      name: 'Murɗewar ganyen tumatir',
      symptomsShort: 'Ganye suna murɗewa sama suna ƙanƙancewa tare da ƙananan fararen ƙudaje.',
      firstStepShort: 'Duba ƙasan ganye don fararen ƙudaje kuma ka cire shukar da ta kamu da wuri.',
    },
  },

  // ---- PEPPER ----
  'pepper-anthracnose': {
    yo: {
      name: 'Àrùn Anthracnose ata',
      symptomsShort: 'Àmì dúdú tàbí pupa ríró lórí èso ata tó ti pọ́n.',
      firstStepShort: 'Kó èso tó bàjẹ́ kúrò kí o sì gbé wọn jìnnà sí oko.',
    },
    ig: {
      name: 'Ọrịa Anthracnose ose',
      symptomsShort: 'Ntụpọ gburugburu nchara ma ọ bụ ojii na mkpụrụ ose chara acha.',
      firstStepShort: 'Wepụ mkpụrụ mebiri emebi ma bibie ha.',
    },
    ha: {
      name: 'Cutar Anthracnose ta barkono',
      symptomsShort: 'Tabo mai zurfi da ruwan kasa a jikin ƴaƴan barkono.',
      firstStepShort: 'Cire ƴaƴan da suka lalace kuma ka fitar da su daga gona.',
    },
  },
  'pepper-aphids': {
    yo: {
      name: 'Kòkòrò kékeré (Aphids) lórí ata',
      symptomsShort: 'Àwọn kòkòrò kékeré lórí ìsàlẹ̀ ewé tó máa ń fa ìká ewé.',
      firstStepShort: 'Fọ ìsàlẹ̀ ewé pẹ̀lú omi tó mọ́ tàbí omi ọṣẹ fẹ́ẹ́rẹ́ ní àárọ̀.',
    },
    ig: {
      name: 'Ahụhụ aphids n’ose',
      symptomsShort: 'Obere ahụhụ n’okpuru akwụkwọ na-eme ka ha kpụkọta.',
      firstStepShort: 'Wụọ okpuru akwụkwọ mmiri dị ọcha ma ọ bụ mmiri ncha dị nro.',
    },
    ha: {
      name: 'Ƙananan kwari (Aphids) a barkono',
      symptomsShort: 'Ƙananan kwari a ƙasan ganye da ke sa ganyen ya murɗe.',
      firstStepShort: 'Wanke ƙasan ganyen da ruwa mai tsabta ko ruwan sabulu marar ƙarfi.',
    },
  },
  'pepper-leaf-curl': {
    yo: {
      name: 'Ìká ewé ata',
      symptomsShort: 'Ewé ata ká, ó fọ́ ó sì dà bí ìgbà tí èso dín kù.',
      firstStepShort: 'Fa igi tó bàjẹ́ jù kí o sì ṣàyẹ̀wò kòkòrò funfun àti mites.',
    },
    ig: {
      name: 'Ọrịa akwụkwọ ose kpụkọtara',
      symptomsShort: 'Akwụkwọ ose na-agbagọ, mkpụrụ na-adị obere.',
      firstStepShort: 'Wepụ osisi mebiri emebi ma lelee maka ahụhụ.',
    },
    ha: {
      name: 'Murɗewar ganyen barkono',
      symptomsShort: 'Ganyen barkono suna murɗewa kuma ƴaƴan suna ƙanƙancewa.',
      firstStepShort: 'Cire shukar da ta lalace sosai kuma ka duba ƙananan kwari.',
    },
  },
  'pepper-powdery-mildew': {
    yo: {
      name: 'Ìyẹ̀fun funfun lórí ata',
      symptomsShort: 'Ìyẹ̀fun funfun wà ní ìsàlẹ̀ ewé, ewé sì máa ń jábọ́.',
      firstStepShort: 'Fi ààyè sí àárín igi ata kí afẹ́fẹ́ lè gba ibẹ̀.',
    },
    ig: {
      name: 'Ntụ ọcha n’akwụkwọ ose',
      symptomsShort: 'Ntụ ọcha n’okpuru akwụkwọ, akwụkwọ na-adada.',
      firstStepShort: 'Kwe ka ikuku gafere n’etiti osisi ose.',
    },
    ha: {
      name: 'Foda fari a ganyen barkono',
      symptomsShort: 'Foda fari a ƙasan ganye sannan ganye suna faɗuwa.',
      firstStepShort: 'Ba da tazara tsakanin shuke-shuke don iska ta shiga.',
    },
  },
  'pepper-calcium-magnesium': {
    yo: {
      name: 'Àìní magnesium / calcium',
      symptomsShort: 'Ewé àtijọ́ di ofeefee ní àárín iṣan ewé, èso sì rọ̀ díẹ̀.',
      firstStepShort: 'Ṣàyẹ̀wò bí o ṣe ń bomi rin oko kí o sì fi ajílẹ̀ ilẹ̀ àdánidá sí i.',
    },
    ig: {
      name: 'Enweghị magnesium / calcium',
      symptomsShort: 'Akwụkwọ ochie na-acha odo n’etiti akwara ha.',
      firstStepShort: 'Lelee ụzọ i si agba mmiri ma tinye compost.',
    },
    ha: {
      name: 'Ƙarancin magnesium / calcium',
      symptomsShort: 'Tsofaffin ganye suna yin rawaya tsakanin jijiyoyi.',
      firstStepShort: 'Duba yadda kake ban ruwa kuma ka ƙara takin gargajiya.',
    },
  },

  // ---- COCOA ----
  'cocoa-black-pod': {
    yo: {
      name: 'Àrùn Black pod kòkó',
      symptomsShort: 'Àmì dúdú olómi tó máa ń bo gbogbo èso kòkó.',
      firstStepShort: 'Kó gbogbo èso dúdú tó bàjẹ́ kúrò lórí igi àti ilẹ̀ kí o sì pa wọ́n run.',
    },
    ig: {
      name: 'Ọrịa Black pod koko',
      symptomsShort: 'Ntụpọ ojii na-ekpuchi mkpụrụ koko niile.',
      firstStepShort: 'Wepụ mkpụrụ ojii mebiri emebi n’osisi na n’ala.',
    },
    ha: {
      name: 'Cutar Black pod ta koko',
      symptomsShort: 'Baƙin tabo mai laima da ke rufe ƴaƴan koko gaba ɗaya.',
      firstStepShort: 'Cire dukkan ƴaƴan da suka yi baƙi daga bishiya da ƙasa.',
    },
  },
  'cocoa-mirids': {
    yo: {
      name: 'Kòkòrò Mirids (Capsids) kòkó',
      symptomsShort: 'Àmì dúdú lórí èso àti ẹ̀ka tuntun tó gbẹ.',
      firstStepShort: 'Gérùn ẹ̀ka tó ti gbẹ kí o sì jẹ́ kí ìmọ́lẹ̀ oòrùn díẹ̀ wọlé.',
    },
    ig: {
      name: 'Ahụhụ Mirids (Capsids) koko',
      symptomsShort: 'Ntụpọ ojii na mkpụrụ na alaka ọhụrụ kpọrọ nkụ.',
      firstStepShort: 'Bipụ alaka kpọrọ nkụ ma mee ka ìhè banye.',
    },
    ha: {
      name: 'Ƙwarin Mirids (Capsids) a koko',
      symptomsShort: 'Baƙaƙen tabo a ƴaƴan koko da rassan sama masu bushewa.',
      firstStepShort: 'Yanke busassun rassa kuma ka bar haske ya shiga gona.',
    },
  },
  'cocoa-swollen-shoot': {
    yo: {
      name: 'Àrùn wíwú ẹ̀ka kòkó (CSSVD)',
      symptomsShort: 'Ẹ̀ka tuntun wú, ewé sì ni àmì pupa àti ofeefee.',
      firstStepShort: 'Sàmì sí igi náà kí o sì pe òṣìṣẹ́ agbẹ̀ lẹ́sẹ̀kẹsẹ̀.',
    },
    ig: {
      name: 'Ọrịa ọzịza alaka koko (CSSVD)',
      symptomsShort: 'Alaka ọhụrụ na-aza aza, akwụkwọ nwere ụcha ọbara na odo.',
      firstStepShort: 'Kaa osisi ahụ akara ma kpọọ onye ọrụ ugbo ozugbo.',
    },
    ha: {
      name: 'Cutar kumburin reshen koko (CSSVD)',
      symptomsShort: 'Sabbin rassa suna kumbura kuma ganye suna yin ja da rawaya.',
      firstStepShort: 'Saka alama a bishiyar kuma ka kira jami’in gona nan take.',
    },
  },
  'cocoa-stem-borer': {
    yo: {
      name: 'Kòkòrò igi kòkó (Stem borer)',
      symptomsShort: 'Ìyẹ̀fun igi àti ihò lórí igi kòkó, ẹ̀ka sì gbẹ.',
      firstStepShort: 'Gérùn ẹ̀ka tó ní ihò kúrò ní isàlẹ̀ ibi tó bàjẹ́.',
    },
    ig: {
      name: 'Ahụhụ na-egwu osisi koko',
      symptomsShort: 'Ntụ osisi na oghere n’ogwe koko, alaka na-akpọ nkụ.',
      firstStepShort: 'Bipụ alaka nwere oghere n’okpuru ebe ahụhụ dị.',
    },
    ha: {
      name: 'Tsutsar mai huda jikin koko',
      symptomsShort: 'Garin itace da ramuka a jikin koko tare da busassun rassa.',
      firstStepShort: 'Yanke reshen da ke da rami ƙasan wurin da ya lalace.',
    },
  },
  'cocoa-magnesium-zinc-deficiency': {
    yo: {
      name: 'Àìní oúnjẹ / zinc kòkó',
      symptomsShort: 'Ewé àtijọ́ di ofeefee, ewé tuntun sì ṣe wẹ́wẹ́.',
      firstStepShort: 'Fi ajílẹ̀ àdánidá sí ìdí igi kí o sì ṣàtúnṣe ìbòji oko.',
    },
    ig: {
      name: 'Enweghị nri ala / zinc koko',
      symptomsShort: 'Akwụkwọ ochie na-acha odo, akwụkwọ ọhụrụ dị warawara.',
      firstStepShort: 'Tinye compost n’okpuru osisi ma hazie ndo nke ọma.',
    },
    ha: {
      name: 'Ƙarancin abincin ƙasa / zinc a koko',
      symptomsShort: 'Tsofaffin ganye suna yin rawaya kuma sabbi suna ƙanƙancewa.',
      firstStepShort: 'Saka takin gargajiya a gindin bishiya kuma ka daidaita inuwa.',
    },
  },
};
