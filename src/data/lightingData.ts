import type { ImageMetadata } from 'astro';
import heroLoungeImg from '../assets/images/hero-lounge.jpg';
import heroDayImg from '../assets/images/hero-day.jpg';
import heroDramaImg from '../assets/images/hero-drama.jpg';
import caseRestaurantAfterImg from '../assets/images/case-restaurant-after.jpg';
import caseRestaurantBeforeImg from '../assets/images/case-restaurant-before.jpg';
import caseVillaAfterImg from '../assets/images/case-villa-after.jpg';
import caseVillaBeforeImg from '../assets/images/case-villa-before.jpg';
import caseHotelAfterImg from '../assets/images/case-hotel-after.jpg';
import caseHotelBeforeImg from '../assets/images/case-hotel-before.jpg';

export interface HeroLightingMode {
  id: 'lounge-2700' | 'day-4000' | 'drama-accent';
  label: string;
  kelvin: string;
  cri: string;
  powerKw: string;
  luxSummary: string;
  contrastRatio: string;
  note: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface ReceiptFixtureRow {
  code: string;
  name: string;
  optics: string;
  cctCri: string;
  driver: string;
  qty: string;
}

export interface ReceiptZoneRow {
  zone: string;
  targetLux: string;
  measuredLux: string;
  ugr: string;
}

export interface DialuxPoint {
  x: number;
  y: number;
  lux: string;
  zone: string;
  hot?: boolean;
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
  afterImage: ImageMetadata;
  beforeImage: ImageMetadata;
  photoAlt: string;
  beforeCaption: string;
  afterCaption: string;
  dialuxCaption: string;
  schemeTitle: string;
  schemeType: 'restaurant' | 'villa' | 'hotel';
  dialuxPoints: DialuxPoint[];
  receipt: {
    reportCode: string;
    protocol: string;
    powerSummary: string;
    ugrSummary: string;
    fixtures: ReceiptFixtureRow[];
    zones: ReceiptZoneRow[];
  };
}

export interface ProcessStage {
  id: 'concept' | 'dialux' | 'spec' | 'aiming';
  stepLabel: string;
  title: string;
  duration: string;
  summary: string;
  parameters: string;
  deliverable: string;
  artifactTitle: string;
  artifactCode: string;
}

export const HERO_LIGHTING_MODES: HeroLightingMode[] = [
  {
    id: 'lounge-2700',
    label: '2700K Вечерний лаунж',
    kelvin: '2700 K',
    cri: 'CRI 98 / R9 94',
    powerKw: '1.42 кВт',
    luxSummary: '75 лк · UGR < 12',
    contrastRatio: 'Контраст 1:5',
    note: 'Закарнизная линия 2700K проявляет рельеф фрезерованного известняка, а утопленные пин-споты подсвечивают травертин без бликов на потолке.',
    image: heroLoungeImg,
    imageAlt: 'Вечерняя архитектурная гостиная в режиме 2700K с тёплой закарнизной подсветкой рельефной стены и акцентным светом на столе из травертина',
  },
  {
    id: 'day-4000',
    label: '4000K Дневной ритм',
    kelvin: '4000 K',
    cri: 'CRI 98 / R9 92',
    powerKw: '2.85 кВт',
    luxSummary: '320 лк · UGR < 16',
    contrastRatio: 'Контраст 1:2.5',
    note: 'Нейтральный заполняющий свет синхронизируется с естественной инсоляцией по датчикам освещённости DALI-2 для дневного сервиса и работы.',
    image: heroDayImg,
    imageAlt: 'Та же архитектурная гостиная в дневном режиме 4000K с открытыми тенями и нейтральным светом',
  },
  {
    id: 'drama-accent',
    label: 'Акцентная драма',
    kelvin: '2400 K',
    cri: 'CRI 98 / R9 96',
    powerKw: '0.78 кВт',
    luxSummary: '35 лк · UGR < 10',
    contrastRatio: 'Контраст 1:12',
    note: 'Линейный свет карнизов полностью отключён: узкий пучок 12° с сотовой решёткой выхватывает только столешницу и керамику, оставляя потолок тёмным.',
    image: heroDramaImg,
    imageAlt: 'Та же архитектурная гостиная в ночном режиме акцентной драмы 2400K с узким лучом 12° на столе из травертина',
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
    groups: '38 групп DALI-2',
    cri: 'CRI 98',
    energySaving: '−41%',
    task: 'Охранный статус кирпичных сводов запрещал штробление и накладные шинопроводы. Базовые потолочные светильники 4500K стирали рельеф кладки и создавали резкие блики в бокалах.',
    solution: 'Разработали систему подвесных низковольтных тяг 24 В в существующих анкерных узлах. Скользящий свет 2400K раскрывает дореволюционный кирпич, а пин-споты 10° с сотовыми блендами (UGR < 11) освещают строго поверхность столов.',
    afterImage: caseRestaurantAfterImg,
    beforeImage: caseRestaurantBeforeImg,
    photoAlt: 'Сводчатый кирпичный зал ресторана «Терруар» с подвесными латунно-графитовыми тягами и акцентным светом 2400K на столах',
    beforeCaption: 'До: плоская заливка 4500K · Ra 80 · UGR 22',
    afterCaption: 'После: оптика 10° / 15° · 2400K · CRI 98 · UGR < 11',
    dialuxCaption: 'DIALux evo: 118 лк на столах · 24 лк проход · 48 лк рельеф свода',
    schemeTitle: 'Разрез сводчатого зала: скользящий луч 15° по кладке и пин-спот 10° на стол',
    schemeType: 'restaurant',
    dialuxPoints: [
      { x: 20, y: 78, lux: '118 лк', zone: 'Стол 01', hot: true },
      { x: 80, y: 78, lux: '115 лк', zone: 'Стол 02', hot: true },
      { x: 50, y: 76, lux: '24 лк', zone: 'Проход' },
      { x: 23, y: 38, lux: '48 лк', zone: 'Свод 15°' },
      { x: 77, y: 38, lux: '46 лк', zone: 'Свод 15°' },
      { x: 50, y: 20, lux: '4 лк', zone: 'Тёмный свод' },
    ],
    receipt: {
      reportCode: 'DLX-2025-TRR-04',
      protocol: 'DALI-2 DT8 · 38 адресных групп · 4 суточных сценария',
      powerSummary: '11.4 кВт (базовый проект) → 6.7 кВт (−41% кВт·ч в вечернем цикле)',
      ugrSummary: 'UGR 10.4 в зоне посадки (норма комфорта для fine dining < 13)',
      fixtures: [
        { code: 'L-01', name: 'Пин-спот на тяге с сотовой блендой', optics: '10° (узкий)', cctCri: '2700K · Ra 98 / R9 95', driver: 'DALI-2 24V CC', qty: '44 шт' },
        { code: 'L-02', name: 'Линейный грейзер сводов (скрытый)', optics: '15° × 45°', cctCri: '2400K · Ra 97 / R9 92', driver: 'DALI-2 48V CV', qty: '36 м.п.' },
        { code: 'L-03', name: 'Проектор винной стены с отсечкой', optics: '24° + шторки', cctCri: '2700K · Ra 98 / R9 94', driver: 'DALI-2 DT6', qty: '14 шт' },
        { code: 'L-04', name: 'Ориентирный свет проходов в плинтусе', optics: '36° асимметрия', cctCri: '2200K · Ra 95', driver: 'DALI-2 24V', qty: '18 шт' },
      ],
      zones: [
        { zone: 'Столешницы (h = 0.75 м)', targetLux: '100–130 лк', measuredLux: '118 лк', ugr: '10.4' },
        { zone: 'Центральный проход (пол)', targetLux: '20–30 лк', measuredLux: '24 лк', ugr: '11.0' },
        { zone: 'Кирпичные арки (вертикаль)', targetLux: '40–60 лк', measuredLux: '48 лк', ugr: '—' },
        { zone: 'Зона выдачи и бара', targetLux: '220–260 лк', measuredLux: '245 лк', ugr: '12.6' },
      ],
    },
  },
  {
    id: 'sosny-villa',
    title: 'Резиденция «Сосны» из монолитного бетона',
    typology: 'Частная резиденция',
    location: 'Московская область, Барвиха',
    year: '2025',
    area: '820 м²',
    groups: '64 группы KNX/DALI',
    cri: 'CRI 98',
    energySaving: '−36%',
    task: 'Панорамное остекление высотой 4.6 м ночью превращалось в чёрные зеркала от отражения потолочных даунлайтов, а монолитный бетон терял тепло и пластику опалубки.',
    solution: 'Заложили безрамочные щелевые профили dark-light на этапе бетонирования и вынесли часть светового баланса в ландшафт за витраж. Внешняя подсветка стволов сосен 2700K убирает зеркальный эффект стекла.',
    afterImage: caseVillaAfterImg,
    beforeImage: caseVillaBeforeImg,
    photoAlt: 'Гостиная загородной виллы «Сосны» из монолитного бетона с щелевыми профилями dark-light и подсвеченными соснами за витражом',
    beforeCaption: 'До: холодные 4800K даунлайты · зеркальные блики в витраже',
    afterCaption: 'После: пазы dark-light 2700K · прозрачное остекление · UGR < 12',
    dialuxCaption: 'DIALux evo: 92 лк диванная зона · 64 лк скользящий бетон · 38 лк сосны',
    schemeTitle: 'Разрез гостиной 4.6 м: утопленный паз dark-light и внешний прожектор на сосны',
    schemeType: 'villa',
    dialuxPoints: [
      { x: 14, y: 42, lux: '64 лк', zone: 'Бетон 15°', hot: true },
      { x: 52, y: 74, lux: '92 лк', zone: 'Гостиная', hot: true },
      { x: 46, y: 44, lux: '38 лк', zone: 'Сосны 2700K' },
      { x: 64, y: 46, lux: '34 лк', zone: 'Ландшафт' },
      { x: 50, y: 16, lux: '6 лк', zone: 'Тёмный потолок' },
      { x: 92, y: 48, lux: '58 лк', zone: 'Стена 2700K' },
    ],
    receipt: {
      reportCode: 'DLX-2025-SSN-11',
      protocol: 'KNX + шлюз DALI-2 DT8 · 64 группы · циркадный сценарий Tunable White',
      powerSummary: '16.8 кВт (проектная сетка) → 10.7 кВт (−36% за счёт диммирования и датчиков)',
      ugrSummary: 'UGR 11.2 в диванной зоне; коэффициент отражения витража компенсирован 1:1.6',
      fixtures: [
        { code: 'V-01', name: 'Безрамочный профиль dark-light в бетон', optics: '24° микропризма', cctCri: '2700–3500K · Ra 98 / R9 93', driver: 'DALI-2 DT8', qty: '28 м.п.' },
        { code: 'V-02', name: 'Утопленный линейный грейзер опалубки', optics: '15° асимметрия', cctCri: '2700K · Ra 98 / R9 95', driver: 'DALI-2 24V', qty: '22 м.п.' },
        { code: 'V-03', name: 'Уличный грунтовый прожектор IP67 (сосны)', optics: '15° / 36° + козырёк', cctCri: '2700K · Ra 92', driver: 'KNX диммер', qty: '16 шт' },
        { code: 'V-04', name: 'Точечный акцент на журнальный стол', optics: '18° dark-light', cctCri: '2700K · Ra 98 / R9 96', driver: 'DALI-2 DT6', qty: '8 шт' },
      ],
      zones: [
        { zone: 'Журнальный стол и диван', targetLux: '80–110 лк', measuredLux: '92 лк', ugr: '11.2' },
        { zone: 'Бетонная каминная стена', targetLux: '50–75 лк', measuredLux: '64 лк', ugr: '—' },
        { zone: 'Стволы сосен за витражом', targetLux: '30–45 лк', measuredLux: '38 лк', ugr: '—' },
        { zone: 'Обеденная зона (сценарий ужин)', targetLux: '140–180 лк', measuredLux: '162 лк', ugr: '11.8' },
      ],
    },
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
    task: 'Требовалось убрать шесть разнородных клавиш у изголовья и сократить ночное потребление в коридорах, сохранив мягкую навигацию без пробуждения гостей ярким светом.',
    solution: 'Объединили свет номера на латунной панели из трёх сценариев («Утро», «Вечер», «Ночь»). При вставании ночью датчик движения у пола плавно включает нижний контур 1 лк с температурой 2200K.',
    afterImage: caseHotelAfterImg,
    beforeImage: caseHotelBeforeImg,
    photoAlt: 'Номер бутик-отеля «Палаццо Север» с тёплой подсветкой шпонированного изголовья, узкими бра для чтения и ночным контуром под кроватью',
    beforeCaption: 'До: 6 потолочных даунлайтов 4300K · плоский свет · 100% нагрузка',
    afterCaption: 'После: карниз 2400K · чтение 18° · ночной ориентир 1 лк',
    dialuxCaption: 'DIALux evo: 145 лк чтение · 34 лк изголовье · 1.2 лк ночной контур',
    schemeTitle: 'Схема номера: мягкая промывка изголовья, оптика чтения 18° и ночной контур 1 лк',
    schemeType: 'hotel',
    dialuxPoints: [
      { x: 50, y: 27, lux: '34 лк', zone: 'Карниз 2400K' },
      { x: 35, y: 52, lux: '145 лк', zone: 'Чтение 18°', hot: true },
      { x: 65, y: 52, lux: '142 лк', zone: 'Чтение 18°', hot: true },
      { x: 50, y: 88, lux: '1.2 лк', zone: 'Ночной контур' },
      { x: 50, y: 12, lux: '3 лк', zone: 'Потолок dark' },
      { x: 82, y: 66, lux: '18 лк', zone: 'Портьеры' },
    ],
    receipt: {
      reportCode: 'DLX-2024-PSV-38',
      protocol: 'DALI-2 BMS-интеграция · 92 группы (лобби + 38 номеров + коридоры)',
      powerSummary: '28.4 кВт (типовой проект) → 15.9 кВт (−44% за счёт ночных датчиков и сцен)',
      ugrSummary: 'UGR 10.8 в зоне чтения; ночной контур 2200K / 1.2 лк не подавляет мелатонин',
      fixtures: [
        { code: 'H-01', name: 'Скрытая линия карниза изголовья', optics: '36° диффузор', cctCri: '2400K · Ra 97 / R9 91', driver: 'DALI-2 24V', qty: '3.2 м / номер' },
        { code: 'H-02', name: 'Поворотный бра для чтения (бронза)', optics: '18° с блендой', cctCri: '2700K · Ra 98 / R9 94', driver: 'DALI-2 CC', qty: '76 шт' },
        { code: 'H-03', name: 'Линия ночного ориентира под кроватью', optics: '24° экран вниз', cctCri: '2200K · Ra 95', driver: 'PIR + DALI-2', qty: '38 компл.' },
        { code: 'H-04', name: 'Коридорный dark-light (диммирование 15%)', optics: '36° UGR < 13', cctCri: '2700K · Ra 96', driver: 'DALI-2 + датчик', qty: '112 шт' },
      ],
      zones: [
        { zone: 'Зона чтения (подушка, 18°)', targetLux: '120–160 лк', measuredLux: '145 лк', ugr: '10.8' },
        { zone: 'Рельеф изголовья (вертикаль)', targetLux: '25–45 лк', measuredLux: '34 лк', ugr: '—' },
        { zone: 'Ночной ориентир у пола', targetLux: '1–2 лк', measuredLux: '1.2 лк', ugr: '< 9' },
        { zone: 'Коридоры (ночной дежурный)', targetLux: '15–25 лк', measuredLux: '18 лк', ugr: '12.1' },
      ],
    },
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'concept',
    stepLabel: 'Этап 01',
    title: 'Световая концепция и матрица сценариев',
    duration: '1–2 недели',
    summary:
      'Разбираем планировки, образцы отделочных материалов и суточный режим работы объекта. Задаём иерархию яркости, цветовые температуры по зонам и логику переключения сцен.',
    parameters: 'CCT 2200K–4000K · иерархия контрастов · 4 суточных пресета',
    deliverable: 'Альбом светоконцепции и матрица сценариев',
    artifactTitle: 'Матрица световых сценариев (фрагмент альбома)',
    artifactCode: 'DOC-01 · SCENE-MATRIX',
  },
  {
    id: 'dialux',
    stepLabel: 'Этап 02',
    title: 'Фотометрический расчёт в DIALux evo',
    duration: '1–2 недели',
    summary:
      'Собираем 3D-модель с реальными коэффициентами отражения камня, дерева и бетона, загружаем IES/LDT-файлы светильников. Проверяем освещённость в люксах и показатель UGR до закупки.',
    parameters: 'IES / LDT фотометрия · расчёт лк · контроль UGR < 13',
    deliverable: 'Отчёт DIALux evo с картами фиктивных цветов',
    artifactTitle: 'Карта освещённости DIALux evo (false-color)',
    artifactCode: 'DOC-02 · DIALUX-ISO',
  },
  {
    id: 'spec',
    stepLabel: 'Этап 03',
    title: 'Подбор оптики и рабочая документация ЭО/СД',
    duration: '2–3 недели',
    summary:
      'Комплектуем объект светильниками с CRI ≥ 95, увязываем глубину встройки и ниши драйверов с вентиляцией и потолками. Готовим чертежи привязок и адресацию DALI-2 / KNX.',
    parameters: 'CRI Ra ≥ 95 / R9 > 90 · КСС 10°–36° · схемы щитов',
    deliverable: 'Рабочие чертежи привязок, спецификация и ТЗ смежникам',
    artifactTitle: 'Ведомость оптики и драйверов (раздел ЭО/СД)',
    artifactCode: 'DOC-03 · SPEC-DALI2',
  },
  {
    id: 'aiming',
    stepLabel: 'Этап 04',
    title: 'Авторский надзор и ночная юстировка',
    duration: 'По графику стройки',
    summary:
      'Проверяем закладные профили до зашивки потолков и тестируем диммирование без мерцания. После чистовой отделки выезжаем ночью: наводим каждый спот, ставим бленды и записываем сцены.',
    parameters: 'Наведение оптики · кривые диммирования · пульсация < 1%',
    deliverable: 'Акт ночной юстировки и паспорт эксплуатации',
    artifactTitle: 'Протокол ночной юстировки и замеров люксметром',
    artifactCode: 'DOC-04 · ACCEPTANCE',
  },
];
