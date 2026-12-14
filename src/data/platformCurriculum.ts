import type { TajweedRuleKind } from '../utils/tajweedRules';

export interface ReadingUnitTab {
  num: string;
  subTab: string;
  label: string;
  /** Semantic track inside #reading-unit-tabs */
  group: 'book' | 'practice';
  /** Additional subTabs that should highlight this parent tab */
  matchSubTabs?: string[];
}

export interface ReadingBookPageOption {
  pageNum: number;
  bookCat: string;
  subTab: string;
  label: string;
}

export interface ReadingUnitConfig {
  id: string;
  unitOrder: string;
  title: string;
  shortTitle: string;
  symbol: string;
  defaultSubTab: string;
  tabs: ReadingUnitTab[];
  tajweedBridge: {
    topicId: string;
    label: string;
    hint: string;
  };
  mushafBridge: {
    page: number;
    surahLabel: string;
    hint: string;
  };
}

export const READING_UNITS: ReadingUnitConfig[] = [
  {
    id: 'letters',
    unitOrder: 'الوحدة الأولى',
    title: 'الحروف الهجائية والتأسيس',
    shortTitle: 'الحروف الهجائية',
    symbol: 'أ',
    defaultSubTab: 'alphabet_book',
    tabs: [
      { num: '١', subTab: 'alphabet_book', label: 'كتاب نور البيان (ص ٢)', group: 'book' },
      { num: '٢', subTab: 'baa', label: 'بستان الحروف الهجائية', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'lathawiya',
      label: 'باب الحروف اللثوية (ث، ذ، ظ)',
      hint: 'مخارج الحروف المتقاربة في النطق',
    },
    mushafBridge: {
      page: 1,
      surahLabel: 'سورة الفاتحة (ص ١)',
      hint: 'تطبيق قراءة الحروف في المصحف',
    },
  },
  {
    id: 'huroof',
    unitOrder: 'الوحدة الثانية',
    title: 'أشكال الحروف وقواعد الوصل',
    shortTitle: 'أشكال الحروف',
    symbol: 'ـبـ',
    defaultSubTab: 'letter_positions_book',
    tabs: [
      {
        num: '١',
        subTab: 'letter_positions_book',
        label: 'كتاب نور البيان (ص ٦–٧)',
        group: 'book',
        matchSubTabs: ['letter_positions_book', 'similarities_book'],
      },
      { num: '٢', subTab: 'wasl', label: 'قواعد الوصل', group: 'practice' },
      { num: '٣', subTab: 'rafasa', label: 'الحروف الرفّاسة', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'lathawiya',
      label: 'باب الحروف اللثوية',
      hint: 'التمييز بين المتشابهات نطقاً (ث/س، ذ/ز، ظ/ز)',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'سورة الإخلاص والفلق والناس (ص ٦٠٤)',
      hint: 'ملاحظة رسم ووصل الحروف في المصحف',
    },
  },
  {
    id: 'fatha',
    unitOrder: 'الوحدة الثالثة',
    title: 'حركة الفتح',
    shortTitle: 'حركة الفتح',
    symbol: 'ـَ',
    defaultSubTab: 'words',
    tabs: [
      {
        num: '١',
        subTab: 'fatha_letters_book',
        label: 'كتاب نور البيان (ص ٣–٥ · ٨–١٢)',
        group: 'book',
        matchSubTabs: ['fatha_letters_book', 'words'],
      },
      { num: '٢', subTab: 'stage1', label: 'مقاطع الفتح', group: 'practice' },
      { num: '٣', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'lathawiya',
      label: 'باب الحروف اللثوية',
      hint: 'ضبط إخراج اللسان في كلمات الفتح',
    },
    mushafBridge: {
      page: 603,
      surahLabel: 'سورة المسد والنصر (ص ٦٠٣)',
      hint: 'تطبيق القراءة بالحركات في قصار السور',
    },
  },
  {
    id: 'kasra',
    unitOrder: 'الوحدة الرابعة',
    title: 'حركة الكسر',
    shortTitle: 'حركة الكسر',
    symbol: 'ـِ',
    defaultSubTab: 'kasra_intro',
    tabs: [
      {
        num: '١',
        subTab: 'kasra_intro',
        label: 'كتاب نور البيان (ص ١٣–١٧)',
        group: 'book',
        matchSubTabs: ['kasra_intro', 'words'],
      },
      { num: '٢', subTab: 'stage1', label: 'مقاطع الكسر', group: 'practice' },
      { num: '٣', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'lathawiya',
      label: 'باب الحروف اللثوية',
      hint: 'إتمام الكسر مع سلامة المخرج',
    },
    mushafBridge: {
      page: 1,
      surahLabel: 'سورة الفاتحة (ص ١)',
      hint: 'تطبيق إتمام الكسرة في آيات الفاتحة',
    },
  },
  {
    id: 'damma',
    unitOrder: 'الوحدة الخامسة',
    title: 'حركة الضم',
    shortTitle: 'حركة الضم',
    symbol: 'ـُ',
    defaultSubTab: 'damma_intro',
    tabs: [
      {
        num: '١',
        subTab: 'damma_intro',
        label: 'كتاب نور البيان (ص ١٨–٢٣)',
        group: 'book',
        matchSubTabs: ['damma_intro', 'words'],
      },
      { num: '٢', subTab: 'stage1', label: 'مقاطع الضم', group: 'practice' },
      { num: '٣', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'qalqalah',
      label: 'باب حروف القلقلة',
      hint: 'التمهيد لضبط الحركات قبل السكون',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'سورة الإخلاص (ص ٦٠٤)',
      hint: 'تطبيق إتمام الضم في قصار السور',
    },
  },
  {
    id: 'madd_alif',
    unitOrder: 'الوحدة السادسة',
    title: 'المد بالألف',
    shortTitle: 'المد بالألف',
    symbol: 'ـَا',
    defaultSubTab: 'words',
    tabs: [
      { num: '١', subTab: 'words', label: 'كتاب نور البيان (ص ٢٤–٢٧)', group: 'book' },
      { num: '٢', subTab: 'stage1', label: 'مقاطع المد', group: 'practice' },
      { num: '٣', subTab: 'stage3', label: 'مقارنة الفتح والمد', group: 'practice' },
      { num: '٤', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'lathawiya',
      label: 'باب الحروف اللثوية',
      hint: 'ضبط الحروف اللثوية مع المد الطبيعي',
    },
    mushafBridge: {
      page: 1,
      surahLabel: 'سورة الفاتحة (ص ١)',
      hint: 'تطبيق المد الطبيعي في المصحف المجوّد',
    },
  },
  {
    id: 'madd_ya',
    unitOrder: 'الوحدة السابعة',
    title: 'المد بالياء',
    shortTitle: 'المد بالياء',
    symbol: 'ـِي',
    defaultSubTab: 'words',
    tabs: [
      { num: '١', subTab: 'words', label: 'كتاب نور البيان (ص ٢٨–٣١)', group: 'book' },
      { num: '٢', subTab: 'stage1', label: 'مقاطع المد', group: 'practice' },
      { num: '٣', subTab: 'stage3', label: 'مقارنة الكسر والمد', group: 'practice' },
      { num: '٤', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'noon_sakinah',
      label: 'أحكام النون الساكنة والتنوين',
      hint: 'الربط بين المدود وأحكام التلاوة',
    },
    mushafBridge: {
      page: 602,
      surahLabel: 'سورة الكوثر والكافرون (ص ٦٠٢–٦٠٣)',
      hint: 'تطبيق المد بالياء في السور القصار',
    },
  },
  {
    id: 'madd_waw',
    unitOrder: 'الوحدة الثامنة',
    title: 'المد بالواو ومراجعة المدود',
    shortTitle: 'المد بالواو',
    symbol: 'ـُو',
    defaultSubTab: 'words',
    tabs: [
      {
        num: '١',
        subTab: 'words',
        label: 'كتاب نور البيان (ص ٣٢–٣٨)',
        group: 'book',
        matchSubTabs: ['words', 'madd_review_book'],
      },
      { num: '٢', subTab: 'stage1', label: 'مقاطع المد', group: 'practice' },
      { num: '٣', subTab: 'stage3', label: 'مقارنة الضم والمد', group: 'practice' },
      { num: '٤', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'noon_sakinah',
      label: 'أحكام النون الساكنة والتنوين',
      hint: 'الانتقال من المدود إلى أحكام التلاوة',
    },
    mushafBridge: {
      page: 603,
      surahLabel: 'سورة الكافرون والنصر (ص ٦٠٣)',
      hint: 'تطبيق المدود الثلاثة في المصحف الشريف',
    },
  },
  {
    id: 'sukun',
    unitOrder: 'الوحدة التاسعة',
    title: 'تدريب السكون واللام القمرية',
    shortTitle: 'تدريب السكون',
    symbol: 'ـْ',
    defaultSubTab: 'sukun_quran_words',
    tabs: [
      {
        num: '١',
        subTab: 'sukun_quran_words',
        label: 'السكون في المصحف (ص ٣٩–٤٦)',
        group: 'book',
        matchSubTabs: ['sukun_quran_words', 'sukun_qamariyya_book', 'sukun_quran_adv'],
      },
      { num: '٢', subTab: 'sukun_imla_book', label: 'الإملاء والقصص (ص ٤٧–٤٩)', group: 'book' },
      {
        num: '٣',
        subTab: 'stage1',
        label: 'المقاطع والمقارنات',
        group: 'practice',
        matchSubTabs: ['stage1', 'stage3'],
      },
      {
        num: '٤',
        subTab: 'qamariyya_intro',
        label: 'اللام القمرية',
        group: 'practice',
        matchSubTabs: ['qamariyya_intro', 'qamariyya_words'],
      },
      { num: '٥', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'qalqalah',
      label: 'باب حروف القلقلة (قُطْبُ جَدّ)',
      hint: 'تطبيق القلقلة على الحروف الساكنة',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'سورة الإخلاص والفلق (ص ٦٠٤)',
      hint: 'استخراج السكون والقلقلة من المصحف',
    },
  },
  {
    id: 'tanween',
    unitOrder: 'الوحدة العاشرة',
    title: 'تدريب التنوين',
    shortTitle: 'تدريب التنوين',
    symbol: 'ـً',
    defaultSubTab: 'tanween_fath_words',
    tabs: [
      {
        num: '١',
        subTab: 'tanween_fath_words',
        label: 'تنوين الفتح (ص ٥٠–٥٢)',
        group: 'book',
        matchSubTabs: ['tanween_fath_words', 'tanween_fath_sentences'],
      },
      {
        num: '٢',
        subTab: 'tanween_kasr_words',
        label: 'تنوين الكسر (ص ٥٣–٥٥)',
        group: 'book',
        matchSubTabs: ['tanween_kasr_words', 'tanween_kasr_sentences'],
      },
      {
        num: '٣',
        subTab: 'tanween_damm_words',
        label: 'تنوين الضم (ص ٥٦–٥٧)',
        group: 'book',
        matchSubTabs: ['tanween_damm_words', 'tanween_damm_sentences'],
      },
      {
        num: '٤',
        subTab: 'tanween_review_quran',
        label: 'المراجعة والإملاء (ص ٥٨–٦١)',
        group: 'book',
        matchSubTabs: ['tanween_review_quran', 'tanween_review_imla', 'book_pages'],
      },
      {
        num: '٥',
        subTab: 'tanween_fath_stage1',
        label: 'المقاطع والمقارنات',
        group: 'practice',
        matchSubTabs: ['tanween_fath_stage1', 'tanween_kasr_stage1', 'tanween_damm_stage1', 'stage1', 'stage3'],
      },
      { num: '٦', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'noon_sakinah',
      label: 'باب أحكام النون الساكنة والتنوين',
      hint: 'الإظهار والإدغام والإقلاب والإخفاء للتنوين',
    },
    mushafBridge: {
      page: 592,
      surahLabel: 'سورة الغاشية (ص ٥٩٢)',
      hint: 'تطبيق أحكام التنوين في المصحف المجوّد',
    },
  },
  {
    id: 'shadda',
    unitOrder: 'الوحدة الحادية عشرة',
    title: 'تدريب الشدة واللام الشمسية',
    shortTitle: 'تدريب الشدة',
    symbol: 'ـّ',
    defaultSubTab: 'shadda_fath_book',
    tabs: [
      {
        num: '١',
        subTab: 'shadda_fath_book',
        label: 'الشدة بالفتح والشمسية (ص ٦٢–٦٥)',
        group: 'book',
        matchSubTabs: ['shadda_fath_book', 'shadda_shamsiyya_book'],
      },
      {
        num: '٢',
        subTab: 'shadda_kasr_book',
        label: 'الكسر والضم (ص ٦٦–٧٢)',
        group: 'book',
        matchSubTabs: ['shadda_kasr_book', 'shadda_kasr_imla', 'shadda_damm_book'],
      },
      {
        num: '٣',
        subTab: 'shadda_review_book',
        label: 'المراجعة والتنوين (ص ٧٣–٧٦)',
        group: 'book',
        matchSubTabs: ['shadda_review_book', 'shadda_tanween_book', 'book_pages'],
      },
      {
        num: '٤',
        subTab: 'stage1',
        label: 'المقاطع والمقارنات',
        group: 'practice',
        matchSubTabs: ['stage1', 'stage3', 'shadda_shamsiyya_stage1', 'shadda_tanween_stage1'],
      },
      { num: '٥', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'noon_meem',
      label: 'باب النون والميم المشددتان',
      hint: 'تطبيق الغنة الكاملة بمقدار حركتين',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'سورة الناس (ص ٦٠٤)',
      hint: 'تطبيق الشدة والغنة في المصحف الشريف',
    },
  },
  {
    id: 'tajweed',
    unitOrder: 'الوحدة الثانية عشرة',
    title: 'أحكام التلاوة ورسم المصحف',
    shortTitle: 'أحكام التلاوة والمصحف',
    symbol: '۞',
    defaultSubTab: 'tajweed_madd_book',
    tabs: [
      { num: '١', subTab: 'tajweed_madd_book', label: 'المدود الفرعية (ص ٧٧–٧٩)', group: 'book' },
      {
        num: '٢',
        subTab: 'tajweed_noon_book',
        label: 'النون والميم (ص ٨٠–٨٤)',
        group: 'book',
        matchSubTabs: ['tajweed_noon_book', 'tajweed_meem_book'],
      },
      {
        num: '٣',
        subTab: 'tajweed_misc_book',
        label: 'القلقلة والترتيل (ص ٨٥–٨٨)',
        group: 'book',
        matchSubTabs: ['tajweed_misc_book', 'tajweed_review_book'],
      },
      {
        num: '٤',
        subTab: 'tajweed_rasm_book',
        label: 'رسم المصحف والهمزة (ص ٨٩–٩٣)',
        group: 'book',
        matchSubTabs: ['tajweed_rasm_book', 'tajweed_hamza_book', 'book_pages'],
      },
      {
        num: '٥',
        subTab: 'stage1',
        label: 'بطاقات التلاوة والمقارنات',
        group: 'practice',
        matchSubTabs: ['stage1', 'stage3'],
      },
      { num: '٦', subTab: 'generator', label: 'المولد الذكي', group: 'practice' },
    ],
    tajweedBridge: {
      topicId: 'noon_sakinah',
      label: 'برنامج التجويد التفاعلي',
      hint: 'مخارج مرئية وتمارين تفاعلية للأحكام',
    },
    mushafBridge: {
      page: 1,
      surahLabel: 'المصحف الشريف المجوّد (ص ١)',
      hint: 'التطبيق المباشر على صفحات المصحف',
    },
  },
];

export const READING_UNIT_PAGES: Record<string, ReadingBookPageOption[]> = {
  letters: [
    { pageNum: 2, bookCat: 'alphabet_book', subTab: 'alphabet_book', label: 'ص ٢ · حروف الهجاء المصورة' },
  ],
  huroof: [
    { pageNum: 6, bookCat: 'huroof_book', subTab: 'letter_positions_book', label: 'ص ٦ · مواضع الحروف' },
    { pageNum: 7, bookCat: 'huroof_book', subTab: 'letter_positions_book', label: 'ص ٧ · الحروف المتشابهة' },
  ],
  fatha: [
    { pageNum: 3, bookCat: 'fatha_letters_book', subTab: 'fatha_letters_book', label: 'ص ٣ · الحروف بالفتح (أ–ذ)' },
    { pageNum: 4, bookCat: 'fatha_letters_book', subTab: 'fatha_letters_book', label: 'ص ٤ · الحروف بالفتح (ر–ع)' },
    { pageNum: 5, bookCat: 'fatha_letters_book', subTab: 'fatha_letters_book', label: 'ص ٥ · الحروف بالفتح (غ–ي)' },
    { pageNum: 8, bookCat: 'fatha_only', subTab: 'words', label: 'ص ٨ · التهجي ١' },
    { pageNum: 9, bookCat: 'fatha_only', subTab: 'words', label: 'ص ٩ · التهجي ٢' },
    { pageNum: 10, bookCat: 'fatha_only', subTab: 'words', label: 'ص ١٠ · المقطعية' },
    { pageNum: 11, bookCat: 'fatha_only', subTab: 'words', label: 'ص ١١ · التجميع' },
    { pageNum: 12, bookCat: 'fatha_only', subTab: 'words', label: 'ص ١٢ · الجُمَل' },
  ],
  kasra: [
    { pageNum: 13, bookCat: 'fatha_kasra', subTab: 'kasra_intro', label: 'ص ١٣ · الحروف بالكسر' },
    { pageNum: 14, bookCat: 'fatha_kasra', subTab: 'words', label: 'ص ١٤ · التهجي' },
    { pageNum: 15, bookCat: 'fatha_kasra', subTab: 'words', label: 'ص ١٥ · المقطعية' },
    { pageNum: 16, bookCat: 'fatha_kasra', subTab: 'words', label: 'ص ١٦ · التجميع' },
    { pageNum: 17, bookCat: 'fatha_kasra', subTab: 'words', label: 'ص ١٧ · الجُمَل' },
  ],
  damma: [
    { pageNum: 18, bookCat: 'all_vowels', subTab: 'damma_intro', label: 'ص ١٨ · الحروف بالضم' },
    { pageNum: 19, bookCat: 'all_vowels', subTab: 'words', label: 'ص ١٩ · التهجي' },
    { pageNum: 20, bookCat: 'all_vowels', subTab: 'words', label: 'ص ٢٠ · المقطعية' },
    { pageNum: 21, bookCat: 'all_vowels', subTab: 'words', label: 'ص ٢١ · التجميع' },
    { pageNum: 22, bookCat: 'all_vowels', subTab: 'words', label: 'ص ٢٢ · الجُمَل' },
    { pageNum: 23, bookCat: 'all_vowels', subTab: 'words', label: 'ص ٢٣ · القصص' },
  ],
  madd_alif: [
    { pageNum: 24, bookCat: 'madd_alif_book_all', subTab: 'words', label: 'ص ٢٤ · المقارنة' },
    { pageNum: 25, bookCat: 'madd_alif_book_all', subTab: 'words', label: 'ص ٢٥ · كلمات قرآنية' },
    { pageNum: 26, bookCat: 'madd_alif_book_all', subTab: 'words', label: 'ص ٢٦ · كلمات إملائية' },
    { pageNum: 27, bookCat: 'madd_alif_book_all', subTab: 'words', label: 'ص ٢٧ · الألف الصغيرة' },
  ],
  madd_ya: [
    { pageNum: 28, bookCat: 'madd_ya_book_all', subTab: 'words', label: 'ص ٢٨ · المقارنة' },
    { pageNum: 29, bookCat: 'madd_ya_book_all', subTab: 'words', label: 'ص ٢٩ · كلمات قرآنية' },
    { pageNum: 30, bookCat: 'madd_ya_book_all', subTab: 'words', label: 'ص ٣٠ · كلمات إملائية' },
    { pageNum: 31, bookCat: 'madd_ya_book_all', subTab: 'words', label: 'ص ٣١ · الياء الصغيرة' },
  ],
  madd_waw: [
    { pageNum: 32, bookCat: 'madd_waw_book_all', subTab: 'words', label: 'ص ٣٢ · المقارنة' },
    { pageNum: 33, bookCat: 'madd_waw_book_all', subTab: 'words', label: 'ص ٣٣ · كلمات قرآنية' },
    { pageNum: 34, bookCat: 'madd_waw_book_all', subTab: 'words', label: 'ص ٣٤ · كلمات إملائية' },
    { pageNum: 35, bookCat: 'madd_waw_book_all', subTab: 'words', label: 'ص ٣٥ · الواو الصغيرة' },
    { pageNum: 36, bookCat: 'madd_review_book', subTab: 'madd_review_book', label: 'ص ٣٦ · مراجعة المدود ١' },
    { pageNum: 37, bookCat: 'madd_review_book', subTab: 'madd_review_book', label: 'ص ٣٧ · مراجعة المدود ٢' },
    { pageNum: 38, bookCat: 'madd_review_book', subTab: 'madd_review_book', label: 'ص ٣٨ · قصص المدود' },
  ],
  sukun: [
    { pageNum: 39, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٣٩ · السكون التأسيسي' },
    { pageNum: 40, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٠ · كلمات قرآنية ١' },
    { pageNum: 41, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤١ · كلمات قرآنية ٢' },
    { pageNum: 42, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٢ · اللام القمرية' },
    { pageNum: 43, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٣ · تراكيب السكون' },
    { pageNum: 44, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٤ · تراكيب وآيات' },
    { pageNum: 45, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٥ · آيات مختارة' },
    { pageNum: 46, bookCat: 'sukun_quran_words', subTab: 'sukun_quran_words', label: 'ص ٤٦ · آيات متصلة' },
    { pageNum: 47, bookCat: 'sukun_imla_book', subTab: 'sukun_imla_book', label: 'ص ٤٧ · المقاطع والكلمات الإملائية' },
    { pageNum: 48, bookCat: 'sukun_imla_book', subTab: 'sukun_imla_book', label: 'ص ٤٨ · كلمات وجُمَل' },
    { pageNum: 49, bookCat: 'sukun_imla_book', subTab: 'sukun_imla_book', label: 'ص ٤٩ · القرآن ويوم العيد' },
  ],
  tanween: [
    { pageNum: 50, bookCat: 'tanween_fath', subTab: 'tanween_fath_words', label: 'ص ٥٠ · تنوين الفتح ١' },
    { pageNum: 51, bookCat: 'tanween_fath', subTab: 'tanween_fath_words', label: 'ص ٥١ · تنوين الفتح · تراكيب' },
    { pageNum: 52, bookCat: 'tanween_fath', subTab: 'tanween_fath_words', label: 'ص ٥٢ · تنوين الفتح · الجُمَل' },
    { pageNum: 53, bookCat: 'tanween_kasr', subTab: 'tanween_kasr_words', label: 'ص ٥٣ · تنوين الكسر ١' },
    { pageNum: 54, bookCat: 'tanween_kasr', subTab: 'tanween_kasr_words', label: 'ص ٥٤ · تنوين الكسر · تراكيب' },
    { pageNum: 55, bookCat: 'tanween_kasr', subTab: 'tanween_kasr_words', label: 'ص ٥٥ · تنوين الكسر · الجُمَل' },
    { pageNum: 56, bookCat: 'tanween_damm', subTab: 'tanween_damm_words', label: 'ص ٥٦ · تنوين الضم ١' },
    { pageNum: 57, bookCat: 'tanween_damm', subTab: 'tanween_damm_words', label: 'ص ٥٧ · تنوين الضم · الجُمَل' },
    { pageNum: 58, bookCat: 'tanween_review_quran', subTab: 'tanween_review_quran', label: 'ص ٥٨ · مراجعة القرآن ١' },
    { pageNum: 59, bookCat: 'tanween_review_quran', subTab: 'tanween_review_quran', label: 'ص ٥٩ · مراجعة القرآن ٢' },
    { pageNum: 60, bookCat: 'tanween_review_imla', subTab: 'tanween_review_quran', label: 'ص ٦٠ · مراجعة إملائية ١' },
    { pageNum: 61, bookCat: 'tanween_review_imla', subTab: 'tanween_review_quran', label: 'ص ٦١ · مراجعة إملائية ٢' },
  ],
  shadda: [
    { pageNum: 62, bookCat: 'shadda_fath_book', subTab: 'shadda_fath_book', label: 'ص ٦٢ · الشدة بالفتح ١' },
    { pageNum: 63, bookCat: 'shadda_fath_book', subTab: 'shadda_fath_book', label: 'ص ٦٣ · الشدة بالفتح ٢' },
    { pageNum: 64, bookCat: 'shadda_shamsiyya_book', subTab: 'shadda_fath_book', label: 'ص ٦٤ · اللام الشمسية ١' },
    { pageNum: 65, bookCat: 'shadda_shamsiyya_book', subTab: 'shadda_fath_book', label: 'ص ٦٥ · اللام الشمسية ٢' },
    { pageNum: 66, bookCat: 'shadda_kasr_book', subTab: 'shadda_kasr_book', label: 'ص ٦٦ · الشدة بالكسر ١' },
    { pageNum: 67, bookCat: 'shadda_kasr_book', subTab: 'shadda_kasr_book', label: 'ص ٦٧ · الشدة بالكسر ٢' },
    { pageNum: 68, bookCat: 'shadda_kasr_book', subTab: 'shadda_kasr_book', label: 'ص ٦٨ · الشدة بالكسر ٣' },
    { pageNum: 69, bookCat: 'shadda_kasr_imla', subTab: 'shadda_kasr_book', label: 'ص ٦٩ · إملاء الكسر' },
    { pageNum: 70, bookCat: 'shadda_damm_book', subTab: 'shadda_kasr_book', label: 'ص ٧٠ · الشدة بالضم ١' },
    { pageNum: 71, bookCat: 'shadda_damm_book', subTab: 'shadda_kasr_book', label: 'ص ٧١ · الشدة بالضم ٢' },
    { pageNum: 72, bookCat: 'shadda_damm_book', subTab: 'shadda_kasr_book', label: 'ص ٧٢ · الشدة بالضم ٣' },
    { pageNum: 73, bookCat: 'shadda_review_book', subTab: 'shadda_review_book', label: 'ص ٧٣ · مراجعة الشدة ١' },
    { pageNum: 74, bookCat: 'shadda_review_book', subTab: 'shadda_review_book', label: 'ص ٧٤ · مراجعة الشدة ٢' },
    { pageNum: 75, bookCat: 'shadda_tanween_book', subTab: 'shadda_review_book', label: 'ص ٧٥ · الشدة والتنوين ١' },
    { pageNum: 76, bookCat: 'shadda_tanween_book', subTab: 'shadda_review_book', label: 'ص ٧٦ · الشدة والتنوين ٢' },
  ],
  tajweed: [
    { pageNum: 77, bookCat: 'tajweed_madd_book', subTab: 'tajweed_madd_book', label: 'ص ٧٧ · المدود الفرعية ١' },
    { pageNum: 78, bookCat: 'tajweed_madd_book', subTab: 'tajweed_madd_book', label: 'ص ٧٨ · المدود الفرعية ٢' },
    { pageNum: 79, bookCat: 'tajweed_madd_book', subTab: 'tajweed_madd_book', label: 'ص ٧٩ · تدريب الآيات' },
    { pageNum: 80, bookCat: 'tajweed_noon_book', subTab: 'tajweed_noon_book', label: 'ص ٨٠ · الإظهار والإدغام' },
    { pageNum: 81, bookCat: 'tajweed_noon_book', subTab: 'tajweed_noon_book', label: 'ص ٨١ · الإقلاب والإخفاء' },
    { pageNum: 82, bookCat: 'tajweed_noon_book', subTab: 'tajweed_noon_book', label: 'ص ٨٢ · تطبيق الآيات' },
    { pageNum: 83, bookCat: 'tajweed_meem_book', subTab: 'tajweed_noon_book', label: 'ص ٨٣ · الميم الساكنة' },
    { pageNum: 84, bookCat: 'tajweed_meem_book', subTab: 'tajweed_noon_book', label: 'ص ٨٤ · مراجعة الترتيل' },
    { pageNum: 85, bookCat: 'tajweed_misc_book', subTab: 'tajweed_misc_book', label: 'ص ٨٥ · المتماثلان والمتقاربان' },
    { pageNum: 86, bookCat: 'tajweed_misc_book', subTab: 'tajweed_misc_book', label: 'ص ٨٦ · القلقلة والوصل' },
    { pageNum: 87, bookCat: 'tajweed_review_book', subTab: 'tajweed_misc_book', label: 'ص ٨٧ · مراجعة الترتيل ١' },
    { pageNum: 88, bookCat: 'tajweed_review_book', subTab: 'tajweed_misc_book', label: 'ص ٨٨ · مراجعة الترتيل ٢' },
    { pageNum: 89, bookCat: 'tajweed_rasm_book', subTab: 'tajweed_rasm_book', label: 'ص ٨٩ · علامات التشكيل' },
    { pageNum: 90, bookCat: 'tajweed_rasm_book', subTab: 'tajweed_rasm_book', label: 'ص ٩٠ · حروف لا تُكتب' },
    { pageNum: 91, bookCat: 'tajweed_hamza_book', subTab: 'tajweed_rasm_book', label: 'ص ٩١ · الهمزة ١ (النبرة والواو)' },
    { pageNum: 92, bookCat: 'tajweed_hamza_book', subTab: 'tajweed_rasm_book', label: 'ص ٩٢ · الهمزة ٢ (الألف والسطر)' },
    { pageNum: 93, bookCat: 'tajweed_hamza_book', subTab: 'tajweed_rasm_book', label: 'ص ٩٣ · المراجعة النهائية' },
  ],
};

export function getReadingBookPageOption(
  unitId: string,
  pageNum?: number
): ReadingBookPageOption | undefined {
  if (!pageNum) return undefined;
  const pages = READING_UNIT_PAGES[unitId] ?? [];
  return pages.find((p) => p.pageNum === pageNum);
}

export function getReadingUnitById(catId: string): ReadingUnitConfig {
  const normalized =
    catId === 'vowels'
      ? 'fatha'
      : catId === 'madd'
        ? 'madd_alif'
        : catId === 'qamariyya'
          ? 'sukun'
          : catId;
  return READING_UNITS.find((u) => u.id === normalized) || READING_UNITS[2]; // default fatha
}

export function resolveActiveReadingTab(unit: ReadingUnitConfig, subTab: string): string {
  for (const tab of unit.tabs) {
    if (tab.subTab === subTab) return tab.subTab;
    if (tab.matchSubTabs && tab.matchSubTabs.includes(subTab)) return tab.subTab;
  }
  return unit.defaultSubTab;
}

export interface TajweedBridgeConfig {
  readingBridge: {
    mainCat: string;
    subTab: string;
    label: string;
    hint: string;
  };
  mushafBridge: {
    page: number;
    surahLabel: string;
    hint: string;
  };
}

export const TAJWEED_CURRICULUM_BRIDGES: Record<string, TajweedBridgeConfig> = {
  lathawiya: {
    readingBridge: {
      mainCat: 'huroof',
      subTab: 'similarities_book',
      label: 'الحروف المتشابهة نطقاً في التدريب القرائي',
      hint: 'مراجعة التأسيس القرائي قبل المخرج',
    },
    mushafBridge: {
      page: 602,
      surahLabel: 'تطبيق في المصحف الشريف (سورة الكوثر · ص ٦٠٢)',
      hint: 'عرض كامل بوضع البث والشرح',
    },
  },
  noon_meem: {
    readingBridge: {
      mainCat: 'shadda',
      subTab: 'stage1',
      label: 'تأسيس الشدة في التدريب القرائي',
      hint: 'فهم الحرف المشدد قبل تطبيق الغنة',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'تطبيق في المصحف الشريف (سورة الناس · ص ٦٠٤)',
      hint: 'استخراج النون والميم المشددتين',
    },
  },
  qalqalah: {
    readingBridge: {
      mainCat: 'sukun',
      subTab: 'stage1',
      label: 'تأسيس السكون في التدريب القرائي',
      hint: 'إتقان الوقف على الساكن أساس القلقلة',
    },
    mushafBridge: {
      page: 604,
      surahLabel: 'تطبيق في المصحف الشريف (سورة الإخلاص والفلق · ص ٦٠٤)',
      hint: 'مواضع القلقلة الكبرى والصغرى',
    },
  },
  noon_sakinah: {
    readingBridge: {
      mainCat: 'tanween',
      subTab: 'tanween_fath_stage1',
      label: 'تأسيس التنوين في التدريب القرائي',
      hint: 'التمييز بين النون الساكنة والتنوين',
    },
    mushafBridge: {
      page: 592,
      surahLabel: 'تطبيق في المصحف الشريف (سورة الغاشية · ص ٥٩٢)',
      hint: 'تطبيق أحكام النون الساكنة والتنوين',
    },
  },
};

export interface MushafLegendTarget {
  program: 'tajweed' | 'reading';
  topicId?: string;
  mainCat?: string;
  subTab?: string;
  tooltip: string;
}

export const MUSHAF_LEGEND_TARGETS: Record<TajweedRuleKind, MushafLegendTarget> = {
  maddLong: {
    program: 'reading',
    mainCat: 'tajweed',
    subTab: 'tajweed_madd_book',
    tooltip: 'اضغط لشرح المدود الفرعية في التدريب القرائي',
  },
  ghunnah: {
    program: 'tajweed',
    topicId: 'noon_meem',
    tooltip: 'اضغط لشرح الغنة والنون والميم المشددتين في برنامج التجويد',
  },
  qalqalah: {
    program: 'tajweed',
    topicId: 'qalqalah',
    tooltip: 'اضغط لشرح باب حروف القلقلة في برنامج التجويد',
  },
  idgham: {
    program: 'tajweed',
    topicId: 'noon_sakinah',
    tooltip: 'اضغط لشرح أحكام النون الساكنة والإدغام في برنامج التجويد',
  },
};

export interface SafaraProgressSnapshot {
  readingMainCat: string;
  readingSubTab: string;
  tajweedTopic: string;
  mushafPage: number;
  mushafSurah: string;
}

const PROGRESS_STORAGE_KEY = 'safara_unified_progress_v1';

const DEFAULT_SNAPSHOT: SafaraProgressSnapshot = {
  readingMainCat: 'fatha',
  readingSubTab: 'words',
  tajweedTopic: 'noon_sakinah',
  mushafPage: 1,
  mushafSurah: 'الفاتحة',
};

export function loadSafaraProgress(): SafaraProgressSnapshot {
  if (typeof window === 'undefined') return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<SafaraProgressSnapshot>;
    return {
      readingMainCat: typeof parsed.readingMainCat === 'string' && parsed.readingMainCat ? parsed.readingMainCat : DEFAULT_SNAPSHOT.readingMainCat,
      readingSubTab: typeof parsed.readingSubTab === 'string' && parsed.readingSubTab ? parsed.readingSubTab : DEFAULT_SNAPSHOT.readingSubTab,
      tajweedTopic: typeof parsed.tajweedTopic === 'string' && parsed.tajweedTopic ? parsed.tajweedTopic : DEFAULT_SNAPSHOT.tajweedTopic,
      mushafPage: typeof parsed.mushafPage === 'number' && parsed.mushafPage >= 1 && parsed.mushafPage <= 604 ? parsed.mushafPage : DEFAULT_SNAPSHOT.mushafPage,
      mushafSurah: typeof parsed.mushafSurah === 'string' && parsed.mushafSurah ? parsed.mushafSurah : DEFAULT_SNAPSHOT.mushafSurah,
    };
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export function saveSafaraProgress(patch: Partial<SafaraProgressSnapshot>): SafaraProgressSnapshot {
  const next = { ...loadSafaraProgress(), ...patch };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}
