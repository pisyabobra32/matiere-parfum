export type VolumeKey = '15 мл' | '50 мл' | '100 мл';

export type AccordId =
  | 'woody'
  | 'lactonic'
  | 'tea'
  | 'fresh'
  | 'cacao'
  | 'molecular';

export interface AccordDefinition {
  id: AccordId;
  label: string;
  code: string;
  nuance: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  keyMolecule: string;
}

export interface Fragrance {
  id: string;
  index: string;
  name: string;
  code: string;
  family: string;
  shortNotes: string;
  description: string;
  image: string;
  concentration: string;
  maturation: string;
  longevity: string;
  batch: string;
  prices: Record<VolumeKey, number>;
  pyramid: {
    top: string[];
    heart: string[];
    base: string[];
  };
  keyMolecules: string[];
  accordWeights: Record<AccordId, number>;
  idealSillage: number;
  sillageLabel: string;
}

export interface RawMaterial {
  id: string;
  index: string;
  name: string;
  formula: string;
  cas: string;
  origin: string;
  dosageLabel: string;
  dosageValue: string;
  role: string;
  description: string;
  usedIn: string;
}

export const VOLUMES: VolumeKey[] = ['15 мл', '50 мл', '100 мл'];

export const ACCORDS: AccordDefinition[] = [
  {
    id: 'woody',
    label: 'Древесные',
    code: '01',
    nuance: 'Светлый кедр, пало санто, сухой ветивер',
    topNotes: ['Стружка белого кедра', 'Розовый перец CO₂'],
    heartNotes: ['Древесина Пало Санто', 'Корень ириса'],
    baseNotes: ['Атласский кедр', 'Гваяковое дерево'],
    keyMolecule: 'Iso E Super (Gamma)',
  },
  {
    id: 'lactonic',
    label: 'Лактонные',
    code: '02',
    nuance: 'Тёплое молоко, фарфоровая пудра, сандал',
    topNotes: ['Парное миндальное молоко', 'Белый кардамон'],
    heartNotes: ['Молочный пар', 'Масло ириса Паллида'],
    baseNotes: ['Австралийский сандал', 'Амбреттолид'],
    keyMolecule: 'δ-Decalactone',
  },
  {
    id: 'tea',
    label: 'Чайные',
    code: '03',
    nuance: 'Чёрный чай, дымный лист, мате',
    topNotes: ['Зелёное яблоко', 'Лист петитгрейна'],
    heartNotes: ['Абсолют чёрного чая', 'Лист мате'],
    baseNotes: ['Ветивер Гаити', 'Дубовый мох (Evernyl)'],
    keyMolecule: 'Theaspirane',
  },
  {
    id: 'fresh',
    label: 'Свежие / Минеральные',
    code: '04',
    nuance: 'Мокрый камень, лист инжира, холодное стекло',
    topNotes: ['Калон 1951', 'Мокрый травертин'],
    heartNotes: ['Надломленный лист инжира', 'Белый чай'],
    baseNotes: ['Минеральный амброксан', 'Кедровый спирт'],
    keyMolecule: 'Calone 1951',
  },
  {
    id: 'cacao',
    label: 'Кофейно-шоколадные',
    code: '05',
    nuance: 'Обжаренный какао-боб, арабика, тонка',
    topNotes: ['Зёрна арабики тёмной обжарки', 'Пряная шелуха какао'],
    heartNotes: ['Абсолют какао-боба', 'Сухой табачный лист'],
    baseNotes: ['Абсолют бобов тонка', 'Бензоин Сиама'],
    keyMolecule: 'Roasted Pyrazines',
  },
  {
    id: 'molecular',
    label: 'Молекулярные',
    code: '06',
    nuance: 'Кеталокс, Iso E Super, прозрачный мускус',
    topNotes: ['Альдегид C-12 MNA', 'Чистый озоновый воздух'],
    heartNotes: ['Iso E Super 38%', 'Гедеон высокой чистоты'],
    baseNotes: ['Кеталокс (Cetalox)', 'Белый макроциклический мускус'],
    keyMolecule: 'Cetalox®',
  },
];

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'bois-blanc',
    index: '01',
    name: 'BOIS BLANC',
    code: 'MAT·01 · EDP 22%',
    family: 'Древесный · Молекулярный',
    shortNotes: 'Iso E Super, светлый кедр, пало санто, белый мускус',
    description:
      'Прозрачная архитектура сухого дерева и тёплой кожи. Высокая дозировка Iso E Super обволакивает светлый кедр и смолистый дымок пало санто невесомым минеральным коконом.',
    image: './images/scent-bois.webp',
    concentration: 'EDP 22%',
    maturation: 'Мацерация 6 недель · Фильтрация при +4 °C',
    longevity: '9–12 часов на коже',
    batch: 'ПАРТИЯ 04·26',
    prices: {
      '15 мл': 6800,
      '50 мл': 16500,
      '100 мл': 24000,
    },
    pyramid: {
      top: ['Стружка белого кедра', 'Розовый перец CO₂', 'Бергамот Калабрии'],
      heart: ['Древесина Пало Санто', 'Iso E Super (Gamma)', 'Корень фиалки'],
      base: ['Виргинский кедр', 'Белый макроциклический мускус', 'Амбреттолид'],
    },
    keyMolecules: ['Iso E Super (38%)', 'Palo Santo Distillate', 'Ambrettolide'],
    accordWeights: {
      woody: 0.96,
      molecular: 0.92,
      lactonic: 0.22,
      fresh: 0.28,
      tea: 0.14,
      cacao: 0.05,
    },
    idealSillage: 32,
    sillageLabel: 'Интимный древесный кокон',
  },
  {
    id: 'lait-noir',
    index: '02',
    name: 'LAIT NOIR',
    code: 'MAT·02 · EDP 22%',
    family: 'Лактонный · Кофейный',
    shortNotes: 'Тёплое молоко, обжаренный какао-боб, сандал',
    description:
      'Контраст фарфоровой мягкости тёплого молока и сухой горечи свежеобжаренных какао-бобов. Австралийский сандал собирает композицию в густой, тактильный вечерний шлейф.',
    image: './images/scent-lait.webp',
    concentration: 'EDP 22%',
    maturation: 'Мацерация 8 недель · Ручной розлив',
    longevity: '10–14 часов на коже',
    batch: 'ПАРТИЯ 04·26',
    prices: {
      '15 мл': 7200,
      '50 мл': 17800,
      '100 мл': 25600,
    },
    pyramid: {
      top: ['Тёплое миндальное молоко', 'Зёрна обжаренной арабики', 'Кардамон'],
      heart: ['Абсолют какао-боба', 'Лактон фарфорового пара', 'Масло ириса'],
      base: ['Австралийский сандал', 'Абсолют бобов тонка', 'Бензоин Сиама'],
    },
    keyMolecules: ['δ-Decalactone', 'Cacao Absolute', 'Santalol'],
    accordWeights: {
      woody: 0.48,
      molecular: 0.16,
      lactonic: 0.98,
      fresh: 0.02,
      tea: 0.12,
      cacao: 0.96,
    },
    idealSillage: 82,
    sillageLabel: 'Объёмный бархатный шлейф',
  },
  {
    id: 'the-fume',
    index: '03',
    name: 'THÉ FUMÉ',
    code: 'MAT·03 · EDP 22%',
    family: 'Чайный · Зелёный',
    shortNotes: 'Чёрный чай, зелёное яблоко, ветивер, мох',
    description:
      'Сухой лист копчёного чёрного чая, заваренный в прохладной тени сада. Тонкий хруст зелёного яблока уступает место землистой тишине гаитянского ветивера и дубового мха.',
    image: './images/scent-the.webp',
    concentration: 'EDP 22%',
    maturation: 'Мацерация 7 недель · Нефильтрованный настой',
    longevity: '8–11 часов на коже',
    batch: 'ПАРТИЯ 04·26',
    prices: {
      '15 мл': 6900,
      '50 мл': 16900,
      '100 мл': 24500,
    },
    pyramid: {
      top: ['Зелёное яблоко', 'Лист петитгрейна', 'Цедра зелёного бергамота'],
      heart: ['Абсолют чёрного чая', 'Копчёный лист Лапсанг', 'Мате'],
      base: ['Ветивер Гаити', 'Дубовый мох (Evernyl)', 'Гваяковое дерево'],
    },
    keyMolecules: ['Black Tea Absolute', 'Vetiverol', 'Evernyl'],
    accordWeights: {
      woody: 0.56,
      molecular: 0.24,
      lactonic: 0.06,
      fresh: 0.48,
      tea: 0.98,
      cacao: 0.18,
    },
    idealSillage: 64,
    sillageLabel: 'Графичный камерный шлейф',
  },
  {
    id: 'verre-froid',
    index: '04',
    name: 'VERRE FROID',
    code: 'MAT·04 · EDP 22%',
    family: 'Свежий · Минеральный',
    shortNotes: 'Калон, мокрый камень, лист инжира, амброксан, кеталокс',
    description:
      'Холодное лабораторное стекло и светлый травертин после утреннего дождя. Зелёный сок надломленного листа инжира растворяется в кристальном воздухе кеталокса и амброксана.',
    image: './images/scent-verre.webp',
    concentration: 'EDP 22%',
    maturation: 'Мацерация 5 недель · Криофильтрация',
    longevity: '9–12 часов на коже',
    batch: 'ПАРТИЯ 04·26',
    prices: {
      '15 мл': 7000,
      '50 мл': 17200,
      '100 мл': 24900,
    },
    pyramid: {
      top: ['Калон (Calone 1951)', 'Мокрый известняк', 'Раздавленный лист инжира'],
      heart: ['Зелёный сок инжира', 'Холодный минеральный воздух', 'Белый чай'],
      base: ['Кеталокс (Cetalox)', 'Амброксан', 'Чистый кедровый спирт'],
    },
    keyMolecules: ['Cetalox (14%)', 'Calone 1951', 'Stemone (Fig Leaf)'],
    accordWeights: {
      woody: 0.22,
      molecular: 0.86,
      lactonic: 0.18,
      fresh: 0.98,
      tea: 0.32,
      cacao: 0.0,
    },
    idealSillage: 52,
    sillageLabel: 'Прозрачный минеральный ореол',
  },
];

export const DISCOVERY_SET = {
  id: 'discovery-set',
  name: 'DISCOVERY SET',
  subtitle: 'Ольфакторный архив',
  volume: '4 × 5 мл',
  price: 5400,
  image: './images/hero-bottle.webp',
  description:
    'Четыре стеклянных атомайзера всех формул коллекции (01–04) с набором лабораторных блоттеров из хлопковой бумаги.',
};

export const RAW_MATERIALS: RawMaterial[] = [
  {
    id: 'iso-e-super',
    index: '01',
    name: 'Iso E Super',
    formula: 'C₁₆H₂₆O',
    cas: 'CAS 54464-57-2',
    origin: 'Синтез · Фракция Gamma-Изомера',
    dosageLabel: 'Дозировка до',
    dosageValue: '38.0%',
    role: 'Пространственный диффузор · Вторая кожа',
    description:
      'Прозрачная древесно-амбровая молекула с уникальной кинетикой испарения: она адаптируется к температуре кожи, затихая и проявляясь вновь мягким бархатом светлого кедра.',
    usedIn: '01 — BOIS BLANC',
  },
  {
    id: 'cetalox',
    index: '02',
    name: 'Cetalox',
    formula: 'C₁₆H₂₈O',
    cas: 'CAS 3738-00-9',
    origin: 'Стереоселективный синтез · Женева',
    dosageLabel: 'Дозировка до',
    dosageValue: '14.0%',
    role: 'Минеральный фиксатор чистой амбры',
    description:
      'Эталонная молекула белой кристаллической амбры. Лишена животной тяжести: создаёт ощущение холодного стекла, минерального света и чистого воздуха вокруг владельца.',
    usedIn: '04 — VERRE FROID',
  },
  {
    id: 'palo-santo',
    index: '03',
    name: 'Palo Santo',
    formula: 'Bursera graveolens',
    cas: 'CAS 959130-05-3',
    origin: 'Манаби, Эквадор · Этичный сбор',
    dosageLabel: 'Паровая дистилляция',
    dosageValue: '4+ года',
    role: 'Смолистое древесно-лактонное сердце',
    description:
      'Эфирное масло получают исключительно из естественно поваленных ветвей, выдержанных в сухом климате не менее четырёх лет. Соединяет тонкий дымок ладана, сливочную древесину и сухие травы.',
    usedIn: '01 — BOIS BLANC',
  },
  {
    id: 'black-tea-absolute',
    index: '04',
    name: 'Black Tea Absolute',
    formula: 'Camellia sinensis',
    cas: 'CAS 84650-60-2',
    origin: 'Фуцзянь → Экстракция в Грассе',
    dosageLabel: 'Экстракция',
    dosageValue: 'CO₂ / Abs.',
    role: 'Терпкая ботаническая вертикаль',
    description:
      'Густой тёмный абсолют ферментированного чайного листа сохраняет сухой шелест заварки, мягкую дымность сушки над сосновыми углями и тонкий танинный оттенок.',
    usedIn: '03 — THÉ FUMÉ',
  },
];

export function formatPrice(value: number): string {
  return `${value.toLocaleString('ru-RU')} ₽`;
}
