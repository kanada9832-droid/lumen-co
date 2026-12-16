export interface HeroLightingMode {
  id: 'lounge-2700' | 'day-4000' | 'drama-accent';
  label: string;
  shortLabel: string;
  kelvin: string;
  cri: string;
  powerKw: string;
  luxSummary: string;
  contrastRatio: string;
  note: string;
}

export interface ProjectCase {
  id: string;
  title: string;
  typology: string;
  location: string;
  year: string;
  area: string;
  groups: string;
  cri: string;
  energySaving: string;
  task: string;
  solution: string;
  photoId: string;
  photoAlt: string;
  fallbackSrc: string;
  beforeSummary: string;
  beforeMetrics: string;
  afterSummary: string;
  afterMetrics: string;
  schemeTitle: string;
  schemeType: 'restaurant' | 'villa' | 'hotel';
}

export interface ProcessStage {
  index: string;
  title: string;
  duration: string;
  description: string;
  parameters: string;
  deliverable: string;
}

export type ObjectTypeKey = 'restaurant' | 'residence' | 'hotel';
export type AutomationLevelKey = 'basic' | 'dali' | 'knx';

export interface ObjectTypeOption {
  key: ObjectTypeKey;
  label: string;
  subtitle: string;
  ratePerSqm: number;
  groupsPer100Sqm: number;
  baseWeeks: number;
}

export interface AutomationOption {
  key: AutomationLevelKey;
  label: string;
  subtitle: string;
  multiplier: number;
  extraWeeks: number;
}

export const HERO_IMAGE = {
  id: '1600210492486-724fe5c67fb0',
  alt: 'Архитектурная гостиная с многоуровневым освещением и фактурами камня и дерева',
  fallback: '/fallbacks/scene-hero.svg',
};

export function unsplashUrl(photoId: string, width: number): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=85`;
}

export function unsplashSrcSet(photoId: string): string {
  return [
    `${unsplashUrl(photoId, 700)} 700w`,
    `${unsplashUrl(photoId, 1100)} 1100w`,
    `${unsplashUrl(photoId, 1600)} 1600w`,
  ].join(', ');
}

export const HERO_LIGHTING_MODES: HeroLightingMode[] = [
  {
    id: 'lounge-2700',
    label: '2700K Вечерний лаунж',
    shortLabel: '2700K Лаунж',
    kelvin: '2700 K',
    cri: 'CRI 98 · R9 94',
    powerKw: '1.42 кВт',
    luxSummary: '75 лк · UGR < 12',
    contrastRatio: 'Контраст 1:5',
    note: 'Тёплый закарнизный свет снимает резкие тени, а акценты 24° выделяют фактуру дерева и столешницы без бликов в поле зрения.',
  },
  {
    id: 'day-4000',
    label: '4000K Дневной ритм',
    shortLabel: '4000K Дневной',
    kelvin: '4000 K',
    cri: 'CRI 98 · R9 92',
    powerKw: '2.85 кВт',
    luxSummary: '320 лк · UGR < 16',
    contrastRatio: 'Контраст 1:2.5',
    note: 'Нейтральное заполняющее освещение синхронизируется с естественной инсоляцией по датчикам DALI-2 для сервиса и дневной работы.',
  },
  {
    id: 'drama-accent',
    label: 'Акцентная драма',
    shortLabel: 'Акцентная драма',
    kelvin: '2400 K',
    cri: 'CRI 98 · R9 96',
    powerKw: '0.78 кВт',
    luxSummary: '35 лк · UGR < 10',
    contrastRatio: 'Контраст 1:12',
    note: 'Потолок полностью уведён в тень: узколучевая оптика 12° с сотовыми решётками работает точечно по столам и пластике камня.',
  },
];

export const PROJECT_CASES: ProjectCase[] = [
  {
    id: 'terroir-restaurant',
    title: 'Ресторан «Терруар» в особняке XIX века',
    typology: 'Гастрономия и историческая архитектура',
    location: 'Москва, Солянка',
    year: '2025',
    area: '460 м²',
    groups: '38 групп DALI',
    cri: 'CRI 98',
    energySaving: '−41%',
    task: 'Охранный статус кирпичных сводов запрещал штробление потолка и монтаж стандартных шинопроводов. При базовом освещении зал терял камерность, а глянцевая посуда давала резкие блики.',
    solution: 'Спроектировали систему тонких латунных тяг на 24 В в существующих анкерных узлах. Скользящий свет 2400K раскрывает рельеф дореволюционной кладки, а пин-споты 10° с антибликовыми сотами (UGR < 11) формируют световой акцент строго в границах стола.',
    photoId: '1514933651103-005eec06c04b',
    photoAlt: 'Интерьер камерного ресторана в историческом здании с акцентным освещением столов и барной зоны',
    fallbackSrc: '/fallbacks/case-restaurant.svg',
    beforeSummary: 'Равномерная потолочная заливка 4200K: плоская кладка и слепящие блики на стекле',
    beforeMetrics: 'Ra 80 · 310 лк ровно · UGR 22',
    afterSummary: 'Узколучевой сценарий 2400K / 10°: тёмный свод и мягкий рефлекс от столешниц',
    afterMetrics: 'CRI 98 · 115 лк стол / 22 лк проход · UGR < 11',
    schemeTitle: 'Разрез сводчатого зала: скользящий луч 15° по кладке и пин-спот 10° на стол',
    schemeType: 'restaurant',
  },
  {
    id: 'sosny-villa',
    title: 'Загородная резиденция «Сосны» из монолитного бетона',
    typology: 'Частная резиденция',
    location: 'Московская область, Барвиха',
    year: '2025',
    area: '820 м²',
    groups: '64 группы KNX/DALI',
    cri: 'CRI 98',
    energySaving: '−36%',
    task: 'Панорамное остекление высотой 4.6 м в тёмное время суток превращалось в чёрные зеркала из-за отражения потолочных светильников, а открытый бетон выглядел холодным и плоским.',
    solution: 'Интегрировали безрамочные щелевые профили на этапе опалубки и перенесли часть светового баланса в ландшафт за фасад. Внешняя подсветка стволов сосен 2700K убирает зеркальный эффект стекла, а Tunable White 2700–3500K согревает текстуру бетона.',
    photoId: '1600607687939-ce8a6c25118c',
    photoAlt: 'Современная загородная вилла из монолитного бетона с панорамным остеклением и скрытым архитектурным светом',
    fallbackSrc: '/fallbacks/case-villa.svg',
    beforeSummary: 'Стандартные потолочные даунлайты: зеркальные блики в витражах и серый тон бетона',
    beforeMetrics: 'Ra 82 · 4500K · отражения в остеклении',
    afterSummary: 'Безрамочный dark-light + ландшафтный баланс: прозрачные витражи и тёплая пластика стен',
    afterMetrics: 'CRI 98 · 2700K–3500K · UGR < 12',
    schemeTitle: 'Разрез гостиной 4.6 м: утопленный паз dark-light и внешний прожектор на сосны',
    schemeType: 'villa',
  },
  {
    id: 'palazzo-sever-hotel',
    title: 'Бутик-отель «Палаццо Север» на 38 номеров',
    typology: 'Гостиничная архитектура',
    location: 'Санкт-Петербург, наб. Мойки',
    year: '2024',
    area: '1 340 м²',
    groups: '92 группы DALI-2',
    cri: 'CRI 97',
    energySaving: '−44%',
    task: 'Необходимо было убрать визуальный шум из шести выключателей у изголовья и сократить ночной перерасход электроэнергии в протяжённых коридорах без потери ощущения безопасности.',
    solution: 'Внедрили циркадную программу в лобби и латунные сценарные панели на 3 клавиши в номерах («Утро», «Вечер», «Ночной ориентир»). При вставании ночью датчик движения плавно включает нижний контур 1 лк вдоль пола, не сбивая мелатониновый цикл гостя.',
    photoId: '1618773928121-c32242e63f39',
    photoAlt: 'Спальня и лаунж-зона камерного бутик-отеля со скрытой закарнизной подсветкой и тёплым светом',
    fallbackSrc: '/fallbacks/case-hotel.svg',
    beforeSummary: 'Разрозненные точечные светильники: пересвет изголовья и резкие тени в коридоре',
    beforeMetrics: 'Ra 82 · 4000K · 100% нагрузка ночью',
    afterSummary: 'Многослойная оптика номера + ночной ориентир 1 лк по датчику движения у пола',
    afterMetrics: 'CRI 97 · 2200K–3000K · экономия 44% кВт·ч',
    schemeTitle: 'Схема номера: мягкая промывка стены, оптика чтения 18° и ночной контур 1 лк',
    schemeType: 'hotel',
  },
];

export const OBJECT_TYPE_OPTIONS: ObjectTypeOption[] = [
  {
    key: 'restaurant',
    label: 'Ресторан / Ритейл',
    subtitle: 'Высокая плотность акцентов, барные и вечерние сценарии',
    ratePerSqm: 2900,
    groupsPer100Sqm: 8.4,
    baseWeeks: 3,
  },
  {
    key: 'residence',
    label: 'Частная резиденция',
    subtitle: 'Скрытая интеграция в отделку, арт-объекты и ландшафт',
    ratePerSqm: 2500,
    groupsPer100Sqm: 7.2,
    baseWeeks: 3.5,
  },
  {
    key: 'hotel',
    label: 'Отель / Офис',
    subtitle: 'Типовые узлы номеров, лобби и циркадная автоматика',
    ratePerSqm: 2200,
    groupsPer100Sqm: 6.2,
    baseWeeks: 4,
  },
];

export const AUTOMATION_OPTIONS: AutomationOption[] = [
  {
    key: 'basic',
    label: 'Базовый',
    subtitle: 'Раздельное включение групп и диммирование по фазе',
    multiplier: 1.0,
    extraWeeks: 0,
  },
  {
    key: 'dali',
    label: 'DALI',
    subtitle: 'Адресное управление DALI-2 и программируемые сцены',
    multiplier: 1.24,
    extraWeeks: 1,
  },
  {
    key: 'knx',
    label: 'KNX Smart',
    subtitle: 'Единый контур: свет, шторы, климат, датчики и Tunable White',
    multiplier: 1.48,
    extraWeeks: 2,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01',
    title: 'Световая концепция и матрица сценариев',
    duration: '1–2 недели',
    description:
      'Разбираем архитектурные планы, образцы отделочных материалов и естественную инсоляцию. Задаём иерархию яркости, цветовые температуры по зонам и логику переключения между дневным, вечерним и ночным режимами.',
    parameters: 'CCT 2200K–4000K · карта контрастов · зоны акцента',
    deliverable: 'Альбом светоконцепции, оптические эскизы и матрица сценариев',
  },
  {
    index: '02',
    title: 'Фотометрический расчёт в DIALux evo',
    duration: '1–2 недели',
    description:
      'Собираем 3D-модель помещения с реальными коэффициентами отражения камня, дерева и бетона, загружаем IES/LDT-файлы оптики. Проверяем нормы освещённости в люксах и исключаем слепящий дискомфорт до начала закупки.',
    parameters: 'IES / LDT фотометрия · расчёт лк · контроль UGR',
    deliverable: 'Отчёт DIALux evo с картами фиктивных цветов (false-color)',
  },
  {
    index: '03',
    title: 'Подбор оборудования и рабочая документация',
    duration: '2–3 недели',
    description:
      'Комплектуем проект архитектурными светильниками с CRI ≥ 95, увязываем глубину встройки и ниши блоков питания с вентиляцией и потолками. Готовим полную рабочую документацию для строителей и щитового производства.',
    parameters: 'CRI Ra ≥ 95 / R9 > 90 · адресация DALI-2 / KNX',
    deliverable: 'Чертежи привязок, схемы групп, спецификация и ТЗ смежникам',
  },
  {
    index: '04',
    title: 'Авторский надзор и ночная юстировка',
    duration: 'По графику стройки',
    description:
      'Проверяем закладные профили до зашивки потолков и тестируем диммирование драйверов без мерцания. После чистовой отделки выезжаем на площадку ночью: вручную наводим каждый поворотный спот, ставим бленды и фиксируем сцены.',
    parameters: 'Юстировка лучей · настройка кривых диммирования · пульсация < 1%',
    deliverable: 'Сданные световые сцены и эксплуатационный паспорт системы',
  },
];
