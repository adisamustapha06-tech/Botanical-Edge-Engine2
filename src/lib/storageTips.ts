/**
 * storageTips.ts
 *
 * DRAFT: check with an expert.
 *
 * Editable post-harvest storage tips for maize, cassava, tomato, pepper,
 * yam, rice, cocoa, and plantain. Keep sentences short and practical.
 */

import type { Language } from './constants';

export const STORAGE_TIPS_DRAFT_NOTICE = 'Draft: check with an expert.';

export interface StorageTipEntry {
  cropKey:
    | 'maize'
    | 'cassava'
    | 'tomato'
    | 'pepper'
    | 'yam'
    | 'rice'
    | 'cocoa'
    | 'plantain';
  cropName: Record<Language, string>;
  shelfLifeNote: Record<Language, string>;
  tips: Record<Language, string[]>;
}

export const STORAGE_TIPS: StorageTipEntry[] = [
  {
    cropKey: 'maize',
    cropName: {
      en: 'Maize',
      yo: 'Àgbàdo',
      ig: 'Ọka',
      ha: 'Masara',
    },
    shelfLifeNote: {
      en: 'Keeps for months when properly dried and sealed.',
      yo: 'Ó máa ń pẹ́ fún oṣù púpọ̀ tí ó bá gbẹ dáadáa tí a sì dì í pa.',
      ig: 'Ọ na-anọ ọtụtụ ọnwa ma ọ bụrụ na a mịrị ya nke ọma ma mechie ya.',
      ha: 'Yana daɗewa tsawon watanni idan ya bushe sosai kuma an rufe shi.',
    },
    tips: {
      en: [
        'Dry grains well on a clean tarpaulin or raised platform before bagging.',
        'Use hermetic (airtight) bags like PICS bags to cut down weevil damage without chemicals.',
        'Keep bags on wooden pallets, away from damp walls and direct floor contact.',
      ],
      yo: [
        'Ẹ sa àgbàdo lórí táápọ́línì mímọ́ tàbí ibi tó ga kí ẹ tó rọ̀ ọ́ sínú àpò.',
        'Ẹ lo àpò afẹ́fẹ́ kò lè wọ̀ (bíi PICS bag) láti dènà kòkòrò.',
        'Ẹ gbé àpò sórí pákó kí ó má bà a kan ilẹ̀ tàbí ògiri tó tutù.',
      ],
      ig: [
        'Mịa ọka nke ọma n’elu akwa dị ọcha tupu ị kụba ya n’akpa.',
        'Jiri akpa na-adịghị ekwe ikuku abata (dịka PICS bag) gbochie ụmụ ahụhụ.',
        'Debe akpa n’elu osisi, ebe dị anya site na mgbidi mmiri na ala.',
      ],
      ha: [
        'A shanya masara a kan shimfiɗa mai tsafta kafin a zuba ta a buhu.',
        'A yi amfani da buhunan da ba sa shigar da iska (kamar PICS bag) don hana kwari.',
        'A ɗora buhuna a kan katako, nesa da bango mai danshi da ƙasa.',
      ],
    },
  },
  {
    cropKey: 'cassava',
    cropName: {
      en: 'Cassava',
      yo: 'Gbágúdá / Ẹ̀gẹ́',
      ig: 'Akpụ',
      ha: 'Rogo',
    },
    shelfLifeNote: {
      en: 'Fresh roots spoil quickly (often within 24 to 48 hours).',
      yo: 'Gbágúdá tuntun máa ń bà jẹ́ kíákíá (láàárín wákàtí 24 sí 48).',
      ig: 'Akpụ ọhụrụ na-emebi ngwa ngwa (n’ime awa 24 ruo 48).',
      ha: 'Ɗanyen rogo yana lalacewa da sauri (cikin awa 24 zuwa 48).',
    },
    tips: {
      en: [
        'Plan harvest for the same day buyers collect or process the roots.',
        'Handle roots gently to avoid cuts and bruises that cause fast rotting.',
        'Store harvested roots in cool shade; keeping soil moisture in lined bags helps briefly.',
      ],
      yo: [
        'Ẹ ya àkókò ìkórè sí ọjọ́ kan náà tí olùrà yóò gbà á tàbí ṣe é.',
        'Ẹ fi pẹ̀lẹ́pẹ̀lẹ́ kó o kí ó má bà a bó tàbí gé.',
        'Ẹ kó o sí ibi tí ojiji wà tí oòrùn kò ti mú un.',
      ],
      ig: [
        'Wepụta akpụ n’otu ụbọchị ahụ onye na-azụ ga-ebu ya ma ọ bụ gwere ya.',
        'Jide ya nke ọma ka ọ ghara inwe mmerụ ahụ na-akpata ire ure ngwa ngwa.',
        'Debe ya n’ebe ndo dị jụụ, zere anwụ kpọmkwem.',
      ],
      ha: [
        'A ciro rogo a ranar da mai saye zai ɗauka ko za a sarrafa shi.',
        'A ɗauke shi a hankali don kada ya ji rauni ya yi saurin ruɓewa.',
        'A ajiye shi a inuwa mai sanyi, nesa da rana.',
      ],
    },
  },
  {
    cropKey: 'tomato',
    cropName: {
      en: 'Tomato',
      yo: 'Tòmátì',
      ig: 'Tomato',
      ha: 'Tumatir',
    },
    shelfLifeNote: {
      en: 'Fresh ripe tomato lasts only a few days without cooling.',
      yo: 'Tòmátì tó pọ́n kì í pẹ́ níbi tí kò tutù.',
      ig: 'Tomato chagoro acha anaghị anọ ogologo oge ma ọ bụrụ na e nweghị oyi.',
      ha: 'Nunan tumatir ba ya daɗewa idan babu sanyi.',
    },
    tips: {
      en: [
        'Use rigid plastic crates instead of woven baskets to stop crushing during transport.',
        'Pick slightly firm (breaker stage) fruits for long-distance buyers.',
        'Keep crates in cool shade and never wash fruits right before long transport.',
      ],
      yo: [
        'Ẹ lo àpótí ṣíṣu (plastic crate) dípò apẹ̀rẹ̀ kí ó má bà a fọ́.',
        'Ẹ ṣà àwọn tí kò rọ̀ jù fún olùrà tó wà ní ọ̀nà jíjìn.',
        'Ẹ gbé e sí ibi òjìji, ẹ má sì fọ ọ́ kí ẹ tó gbé e lọ́jìn.',
      ],
      ig: [
        'Jiri igbe rọba (plastic crate) kama nkata ka ọ ghara ịgbawa n’ụzọ.',
        'Họrọ ndị siri ike ntakịrị maka ndị na-azụ si ebe dị anya.',
        'Debe igbe n’ebe ndo, asachala ya tupu ibupu ya ebe dị anya.',
      ],
      ha: [
        'A yi amfani da kwandon roba (plastic crate) maimakon kwandon ganye don kada ya matse.',
        'A zaɓi waɗanda ba su yi laushi sosai ba don masu saye daga nesa.',
        'A ajiye a inuwa mai sanyi, kada a wanke kafin doguwar tafiya.',
      ],
    },
  },
  {
    cropKey: 'pepper',
    cropName: {
      en: 'Pepper',
      yo: 'Ata',
      ig: 'Ose',
      ha: 'Barkono',
    },
    shelfLifeNote: {
      en: 'Fresh pepper stays firmer in cool airy shade; dried pepper keeps longer.',
      yo: 'Ata tuntun máa ń pẹ́ díẹ̀ níbi afẹ́fẹ́; ata gbígbẹ máa ń pẹ́ jù.',
      ig: 'Ose ọhụrụ na-adị mma n’ebe ikuku dị jụụ; nke mịrị amị na-anọ ogologo oge.',
      ha: 'Ɗanyen barkono yana daɗewa kaɗan a inuwa; busasshe yana daɗewa sosai.',
    },
    tips: {
      en: [
        'Harvest with the short stalk intact to reduce rot and moisture loss.',
        'Sort out bruised or wet fruits immediately before packing.',
        'Pack in airy baskets or crates; keep dry pepper in sealed sacks off the floor.',
      ],
      yo: [
        'Ẹ kórè ata pẹ̀lú kùkù ìdí rẹ̀ kí ó má bà a yára jẹrà.',
        'Ẹ yọ èyí tó bá fọ́ tàbí tutù kúrò lẹ́sẹ̀kẹsẹ̀.',
        'Ẹ dì í sínú apẹ̀rẹ̀ tàbí àpótí tí afẹ́fẹ́ ń fẹ́; ata gbígbẹ lórí pákó.',
      ],
      ig: [
        'Ghọrọ ose ya na obere ogwe ya ka ọ ghara ire ure ngwa ngwa.',
        'Wepụ ndị merụrụ ahụ ma ọ bụ nwee mmiri ozugbo.',
        'Tinye ya n’ime nkata ikuku na-abata; debe nke kpọrọ nkụ n’elu osisi.',
      ],
      ha: [
        'A tsinko barkono da ɗan tsinkensa don kada ya yi saurin lalacewa.',
        'A cire waɗanda suka fashe ko suka yi jika nan take.',
        'A zuba a kwando mai iska; a ajiye busasshe a kan katako.',
      ],
    },
  },
  {
    cropKey: 'yam',
    cropName: {
      en: 'Yam',
      yo: 'Iṣu',
      ig: 'Ji',
      ha: 'Doya',
    },
    shelfLifeNote: {
      en: 'Healthy cured tubers keep well in a cool, airy yam barn.',
      yo: 'Iṣu tó yàgbẹ́ dáadáa máa ń pẹ́ nínú abà iṣu tó tutù.',
      ig: 'Ji siri ike na-anọ ogologo oge n’ọba ji dị jụụ ma nwee ikuku.',
      ha: 'Doya mai lafiya tana daɗewa a rumbu mai sanyi da iska.',
    },
    tips: {
      en: [
        'Cure tubers gently in shade for a few days after harvest so minor skins seal.',
        'Avoid stacking heavy loads that bruise tubers; allow airflow around each layer.',
        'Check regularly for soft spots or sprouts and sell weakened tubers first.',
      ],
      yo: [
        'Ẹ kó iṣu sí òjìji fún ọjọ́ díẹ̀ lẹ́yìn ìkórè kí àwọ̀ rẹ̀ lè le.',
        'Ẹ má ṣe tò ó gùn jù kí ó má bà a fọ́; jẹ́ kí afẹ́fẹ́ máa fẹ́ kọjá.',
        'Ẹ máa yẹ̀ ẹ́ wò déédéé, kí ẹ sì kọ́kọ́ ta èyí tó bá rọ̀.',
      ],
      ig: [
        'Debe ji n’ebe ndo ụbọchị ole na ole ka akpụkpọ ya sie ike.',
        'Ekpukpọla ya arọ karịrị akarị; hapụ ikuku ka ọ na-abata.',
        'Na-elele ya mgbe niile maka ebe dị nro, ree nke dị nro mbụ.',
      ],
      ha: [
        'A ajiye doya a inuwa ’yan kwanaki bayan girbi don bawonta ya ƙarfi.',
        'Kada a ɗora mata nauyi da yawa; a bar iska ta ratsa.',
        'A riƙa dubawa don gano mai laushi ko tsiro, a sayar da ita da farko.',
      ],
    },
  },
  {
    cropKey: 'rice',
    cropName: {
      en: 'Rice',
      yo: 'Ìrẹsì',
      ig: 'Osikapa',
      ha: 'Shinkafa',
    },
    shelfLifeNote: {
      en: 'Well-dried paddy or milled rice stores cleanly in dry, elevated bags.',
      yo: 'Ìrẹsì tó gbẹ dáadáa máa ń pẹ́ nínú àpò gbígbẹ lórí pákó.',
      ig: 'Osikapa mịrị nke ọma na-anọ ogologo oge n’akpa kpọrọ nkụ.',
      ha: 'Shinkafar da ta bushe sosai tana daɗewa a buhu mai bushewa.',
    },
    tips: {
      en: [
        'Dry paddy evenly on clean mats or tarpaulins away from dust and stones.',
        'Use clean sewn sacks or airtight bags to keep out insects and moisture.',
        'Raise bags off bare cement using wooden pallets and keep storage rooms dry.',
      ],
      yo: [
        'Ẹ sa ìrẹsì lórí ẹní tàbí táápọ́línì mímọ́ kí ó má bà a kó òkúta.',
        'Ẹ lo àpò mímọ́ tí a rán pa tàbí àpò tí afẹ́fẹ́ kò lè wọ̀.',
        'Ẹ gbé àpò sórí pákó kí ó má bà a fà ọ̀rinrin láti ilẹ̀.',
      ],
      ig: [
        'Mịa osikapa nke ọma n’elu ute dị ọcha ka ájá na nkume ghara ịbanye.',
        'Jiri akpa dị ọcha ma ọ bụ nke na-egbochi ikuku maka ụmụ ahụhụ.',
        'Debe akpa n’elu osisi ka mmiri si n’ala ghara imetụta ya.',
      ],
      ha: [
        'A shanya shinkafa a kan tabarma ko shimfiɗa mai tsafta nesa da duwatsu.',
        'A yi amfani da buhuna masu tsafta don kare ta daga kwari da danshi.',
        'A ɗora buhunan a kan katako nesa da ƙasa.',
      ],
    },
  },
  {
    cropKey: 'cocoa',
    cropName: {
      en: 'Cocoa',
      yo: 'Kòkó',
      ig: 'Koko',
      ha: 'Koko',
    },
    shelfLifeNote: {
      en: 'Well-fermented, properly dried beans keep quality and prevent mould.',
      yo: 'Kòkó tó gbẹ dáadáa kì í ṣe ewú, ó sì máa ń ní iyì gíga.',
      ig: 'Koko mịrị nke ọma na-anọgide na-adị mma ma gbochie ebu.',
      ha: 'Koko wanda ya bushe sosai yana riƙe inganci kuma ba ya yin fyau.',
    },
    tips: {
      en: [
        'Turn beans regularly while sun-drying on raised clean mats until they snap dry.',
        'Store only in clean jute bags so beans can breathe without trapping dampness.',
        'Keep bags on pallets away from smoke, fuel, fertilizer, or chemical smells.',
      ],
      yo: [
        'Ẹ máa pàrọ̀ ìhà kòkó lórí ẹní gíga títí ó fi gbẹ́ dáadáa.',
        'Ẹ rọ̀ ọ́ sínú àpò jùùtù (jute bag) mímọ́ nìkan.',
        'Ẹ gbé e sórí pákó, jìnnà sí èéfín, epo, ajílẹ̀ tàbí òórùn oògùn.',
      ],
      ig: [
        'Na-atụgharị mkpụrụ koko n’elu ute dị elu ruo mgbe ọ kpọrọ nkụ nke ọma.',
        'Tinye ya n’akpa jute dị ọcha ka ikuku nwee ike ịbata.',
        'Debe ya n’elu osisi, ebe dị anya site na anwụrụ ọkụ, mmanụ, ma ọ bụ ọgwụ.',
      ],
      ha: [
        'A riƙa juya koko a kan shimfiɗa mai tsafta har sai ya bushe sosai.',
        'A zuba a buhun jute mai tsafta kawai don iska ta shiga.',
        'A ɗora a kan katako nesa da hayaƙi, mai, taki, ko ƙamshin magani.',
      ],
    },
  },
  {
    cropKey: 'plantain',
    cropName: {
      en: 'Plantain',
      yo: 'Ọ̀gẹ̀dẹ̀ Àgbagbà',
      ig: 'Jioko / Ọgede',
      ha: 'Ayaba',
    },
    shelfLifeNote: {
      en: 'Green bunches last longer than ripe fingers in cool, shaded air.',
      yo: 'Ọ̀gẹ̀dẹ̀ dúdú máa ń pẹ́ ju èyí tó ti pọ́n lọ níbi òjìji.',
      ig: 'Jioko ndụ na-anọ ogologo oge karịa nke chagoro acha n’ebe ndo.',
      ha: 'Ɗanyen ayaba yana daɗewa fiye da nunan a cikin inuwa mai sanyi.',
    },
    tips: {
      en: [
        'Hang green bunches or lay them gently on soft leaves so fingers do not bruise.',
        'Keep away from direct sun and heat to slow down fast yellowing.',
        'Separate ripening bunches from green ones if you want to extend shelf life.',
      ],
      yo: [
        'Ẹ so ìtọ́ ọ̀gẹ̀dẹ̀ rọ̀ tàbí kí ẹ tẹ́ ẹ sórí ewé kí ó má bà a bó.',
        'Ẹ pa á mọ́ jìnnà sí oòrùn kí ó má bà a yára pọ́n.',
        'Ẹ ya èyí tó ti fẹ́ pọ́n sọ́tọ̀ kúrò lọ́dọ̀ àwọn tó ṣì tutù.',
      ],
      ig: [
        'Kwụba jioko ma ọ bụ debe ya n’elu akwụkwọ dị nro ka ọ ghara imerụ ahụ.',
        'Debe ya ebe dị anya site na anwụ na okpomọkụ ka ọ ghara ịcha ngwa ngwa.',
        'Kewapụ ndị na-acha acha site na ndị ka bụ ndụ.',
      ],
      ha: [
        'A rataya ayaba ko a ajiye a kan ganye mai laushi don kada ta ji rauni.',
        'A nisantata da rana da zafi don kada ta yi saurin nuna.',
        'A raba mai nuna da ɗanya don ta ƙara daɗewa.',
      ],
    },
  },
];
