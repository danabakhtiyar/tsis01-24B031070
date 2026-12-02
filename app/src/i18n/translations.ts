export type Language = 'kk' | 'ru' | 'en';

export const languages: { code: Language; label: string; nativeName: string }[] = [
  { code: 'kk', label: 'ҚАЗ', nativeName: 'Қазақша' },
  { code: 'ru', label: 'РУС', nativeName: 'Русский' },
  { code: 'en', label: 'ENG', nativeName: 'English' },
];

export interface FactItem {
  label: string;
  value: string;
  sub: string;
}
export interface SkillItem {
  name: string;
  desc: string;
}
export interface SubjectItem {
  name: string;
  desc: string;
}

export interface Translation {
  meta: { title: string; description: string; lang: string };
  nav: { about: string; skills: string; achievement: string; journey: string; plans: string; contact: string };
  logo: string;
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    name: string;
    subtitle: string;
    cta: string;
    scroll: string;
  };
  about: {
    label: string;
    headingParts: string[];
    paragraph: string;
    orbit1: string;
    orbit2: string;
    facts: FactItem[];
  };
  skills: {
    label: string;
    headingLead: string;
    headingEm: string;
    headingTail: string;
    description: string;
    items: SkillItem[];
  };
  achievement: {
    label: string;
    badge: string;
    projectLabel: string;
    projectName: string;
    counterSuffix: string;
    headingLead: string;
    headingEm: string;
    paragraph: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    equation: string;
  };
  journey: {
    label: string;
    headingLead: string;
    headingEm: string;
    headingTail: string;
    description: string;
    items: SubjectItem[];
    featureBadge: string;
    featureTitle: string;
    featureDesc: string;
    featureTag: string;
  };
  plans: {
    label: string;
    title: string;
    body: string;
  };
  contact: {
    label: string;
    headingLead: string;
    headingEm: string;
    description: string;
    notice: string;
  };
  privacy: { title: string; body: string };
  footer: {
    bigText: string;
    name: string;
    subtitle: string;
    university: string;
    backToTop: string;
    copyrightLead: string;
  };
  language: { ariaLabel: string };
}

const en: Translation = {
  meta: {
    title: 'BEYOND NUMBERS — Dana Nishanbayeva',
    description:
      'BEYOND NUMBERS — My Digital Universe. The portfolio of Dana Nishanbayeva: Data Analytics, Mathematics, Education, Curiosity.',
    lang: 'en',
  },
  nav: {
    about: 'Origin',
    skills: 'Constellation',
    achievement: 'Impact',
    journey: 'Trajectory',
    plans: 'Plans',
    contact: 'Contact',
  },
  logo: 'Beyond Numbers',
  hero: {
    badge: 'Digital Universe',
    titleLine1: 'BEYOND',
    titleLine2: 'NUMBERS',
    name: 'Dana Nishanbayeva',
    subtitle: 'Data Analytics · Mathematics · Education · Curiosity',
    cta: 'Explore My Universe',
    scroll: 'Scroll',
  },
  about: {
    label: '01 / Origin',
    headingParts: [
      'A universe shaped by',
      'numbers',
      'guided by',
      'curiosity',
      'and driven by the belief that',
      'education',
      'transforms everything.',
    ],
    paragraph:
      'I am Dana Nishanbayeva, a third-year Data Analytics student exploring the intersection of mathematics, data, and human learning. My digital universe is built on the idea that behind every dataset, every equation, and every classroom moment lies a story waiting to be understood.',
    orbit1: 'Curiosity',
    orbit2: 'in orbit',
    facts: [
      { label: 'University', value: 'Kazakh-British Technical University', sub: 'KBTU' },
      { label: 'Year of Study', value: 'Third Year', sub: 'Undergraduate' },
      { label: 'Field of Study', value: 'Data Analytics', sub: 'Data Science' },
      { label: 'Previous School', value: 'S. Rakhimov School', sub: 'Foundation' },
      { label: 'Focus', value: 'Data · Mathematics · Education', sub: 'Interdisciplinary' },
    ],
  },
  skills: {
    label: '02 / Constellation',
    headingLead: 'The',
    headingEm: 'skills',
    headingTail: 'that orbit my work',
    description:
      'Each discipline is a node in a connected network — together they form a constellation for solving problems at the intersection of data and education.',
    items: [
      { name: 'Power BI', desc: 'Interactive dashboards & business intelligence' },
      { name: 'SQL', desc: 'Querying, transforming & managing relational data' },
      { name: 'Tableau', desc: 'Visual analytics & data storytelling' },
      { name: 'Web Development', desc: 'Building digital interfaces & experiences' },
      { name: 'Ed-Tech', desc: 'Educational technology & learning innovation' },
      { name: 'Python', desc: 'Data analysis, scripting & automation' },
    ],
  },
  achievement: {
    label: '03 / Impact',
    badge: 'Achievement',
    projectLabel: 'Project',
    projectName: 'UR MATH',
    counterSuffix: '+',
    headingLead: 'Students prepared for the',
    headingEm: 'Unified National Testing',
    paragraph:
      'According to the portfolio owner, more than three thousand students have been guided through preparation for the UNT — turning mathematics from a barrier into a bridge.',
    card1Title: 'Mentorship at Scale',
    card1Desc:
      'Many individual journeys shaped through structured preparation and dedicated teaching.',
    card2Title: 'Data-Driven Teaching',
    card2Desc:
      'Combining analytics insight with educational craft to identify gaps and accelerate learning outcomes.',
    equation: 'Education × Data = Measurable Impact',
  },
  journey: {
    label: '04 / Trajectory',
    headingLead: 'The path through',
    headingEm: 'knowledge',
    headingTail: '',
    description:
      'A constellation of subjects that build the analytical and creative foundations of my universe — from code to design to ethics.',
    items: [
      { name: 'C++', desc: 'Systems programming & algorithmic foundations' },
      { name: 'Python', desc: 'Data scripting, analysis & scientific computing' },
      { name: 'UI/UX Design', desc: 'User-centered interface & experience design' },
      { name: 'Ethical Design', desc: 'Responsible, inclusive & human-centered technology' },
      { name: 'ADS', desc: 'Algorithms & Data Structures — computational thinking' },
    ],
    featureBadge: 'Extracurricular',
    featureTitle: 'Mathematics',
    featureDesc:
      'Beyond the classroom, mathematics is the gravitational center of my universe — the language that connects data, logic, and beauty. It drives both my academic work and my mission to make learning accessible.',
    featureTag: 'Constant: curiosity',
  },
  plans: {
    label: '05 / Plans',
    title: 'Future Plans',
    body:
      'To continue my studies in Data Analytics, deepen my knowledge of mathematics, and develop educational technology that makes learning more accessible for every student.',
  },
  contact: {
    label: '06 / Contact',
    headingLead: 'Open a',
    headingEm: 'channel',
    description:
      'A direct professional contact method is currently pending approval. Once confirmed, it will appear here.',
    notice:
      'Professional contact details are pending verification and will be published once approved.',
  },
  privacy: {
    title: 'Privacy',
    body: 'This website does not collect personal submissions. localStorage is used only to remember your selected language. Hosting providers may process technical information according to their own privacy policies.',
  },
  footer: {
    bigText: 'BEYOND NUMBERS',
    name: 'Dana Nishanbayeva',
    subtitle: 'Data Analytics · Mathematics · Education · Curiosity',
    university: 'Kazakh-British Technical University',
    backToTop: 'Return to the cosmos',
    copyrightLead: 'A digital universe crafted as a Software Engineering portfolio',
  },
  language: { ariaLabel: 'Select language' },
};

const ru: Translation = {
  meta: {
    title: 'BEYOND NUMBERS — Дана Нишанбаева',
    description:
      'BEYOND NUMBERS — Моя цифровая вселенная. Портфолио Даны Нишанбаевой: анализ данных, математика, образование, любопытство.',
    lang: 'ru',
  },
  nav: {
    about: 'Исток',
    skills: 'Созвездие',
    achievement: 'Влияние',
    journey: 'Траектория',
    plans: 'Планы',
    contact: 'Контакт',
  },
  logo: 'Beyond Numbers',
  hero: {
    badge: 'Цифровая Вселенная',
    titleLine1: 'BEYOND',
    titleLine2: 'NUMBERS',
    name: 'Дана Нишанбаева',
    subtitle: 'Анализ данных · Математика · Образование · Любопытство',
    cta: 'Исследовать вселенную',
    scroll: 'Листайте',
  },
  about: {
    label: '01 / Исток',
    headingParts: [
      'Вселенная, созданная',
      'числами',
      'направляемая',
      'любопытством',
      'и движимая убеждением, что',
      'образование',
      'изменяет всё.',
    ],
    paragraph:
      'Я Дана Нишанбаева, студентка третьего курса по направлению «Анализ данных», исследующая пересечение математики, данных и человеческого обучения. Моя цифровая вселенная построена на идее, что за каждым набором данных, каждым уравнением и каждым моментом в классе скрыта история, ждущая понимания.',
    orbit1: 'Любопытство',
    orbit2: 'на орбите',
    facts: [
      { label: 'Университет', value: 'Казахстанско-Британский технический университет', sub: 'КБТУ' },
      { label: 'Курс', value: 'Третий курс', sub: 'Бакалавриат' },
      { label: 'Направление', value: 'Анализ данных', sub: 'Наука о данных' },
      { label: 'Предыдущая школа', value: 'Школа С. Рахимова', sub: 'Основа' },
      { label: 'Фокус', value: 'Данные · Математика · Образование', sub: 'Междисциплинарный' },
    ],
  },
  skills: {
    label: '02 / Созвездие',
    headingLead: 'Навыки,',
    headingEm: 'навыки',
    headingTail: 'на орбите моей работы',
    description:
      'Каждая дисциплина — узел в связанной сети; вместе они образуют созвездие для решения задач на стыке данных и образования.',
    items: [
      { name: 'Power BI', desc: 'Интерактивные дашборды и бизнес-аналитика' },
      { name: 'SQL', desc: 'Запросы, преобразование и управление реляционными данными' },
      { name: 'Tableau', desc: 'Визуальная аналитика и сторителлинг данных' },
      { name: 'Веб-разработка', desc: 'Создание цифровых интерфейсов и впечатлений' },
      { name: 'Эд-Тех', desc: 'Образовательные технологии и инновации в обучении' },
      { name: 'Python', desc: 'Анализ данных, скрипты и автоматизация' },
    ],
  },
  achievement: {
    label: '03 / Влияние',
    badge: 'Достижение',
    projectLabel: 'Проект',
    projectName: 'UR MATH',
    counterSuffix: '+',
    headingLead: 'Учеников подготовлено к',
    headingEm: 'Единому национальному тестированию',
    paragraph:
      'По словам автора портфолио, более трёх тысяч учеников прошли подготовку к ЕНТ — превращая математику из барьера в мост.',
    card1Title: 'Наставничество в масштабе',
    card1Desc:
      'Множество индивидуальных путей, сформированных через структурированную подготовку и преданное преподавание.',
    card2Title: 'Обучение на основе данных',
    card2Desc:
      'Сочетание аналитических инсайтов с педагогическим мастерством для выявления пробелов и ускорения результатов обучения.',
    equation: 'Образование × Данные = Измеримый результат',
  },
  journey: {
    label: '04 / Траектория',
    headingLead: 'Путь через',
    headingEm: 'знания',
    headingTail: '',
    description:
      'Созвездие предметов, формирующих аналитические и творческие основы моей вселенной — от кода до дизайна и этики.',
    items: [
      { name: 'C++', desc: 'Системное программирование и алгоритмические основы' },
      { name: 'Python', desc: 'Скрипты данных, анализ и научные вычисления' },
      { name: 'UI/UX дизайн', desc: 'Пользовательски-ориентированный дизайн интерфейсов и опыта' },
      { name: 'Этичный дизайн', desc: 'Ответственные, инклюзивные и человекоцентричные технологии' },
      { name: 'АДС', desc: 'Алгоритмы и структуры данных — вычислительное мышление' },
    ],
    featureBadge: 'Внеучебное',
    featureTitle: 'Математика',
    featureDesc:
      'За пределами аудитории математика — гравитационный центр моей вселенной, язык, соединяющий данные, логику и красоту. Она движет и моей учёбой, и моей миссией — сделать обучение доступным.',
    featureTag: 'Константа: любопытство',
  },
  plans: {
    label: '05 / Планы',
    title: 'Будущие планы',
    body:
      'Продолжить обучение по направлению «Анализ данных», углубить знания математики и развивать образовательные технологии, делающие обучение доступным для каждого ученика.',
  },
  contact: {
    label: '06 / Контакт',
    headingLead: 'Открыть',
    headingEm: 'канал',
    description:
      'Прямой профессиональный контакт в настоящее время ожидает подтверждения. Как только он будет согласован, он появится здесь.',
    notice:
      'Профессиональные контактные данные ожидают проверки и будут опубликованы после подтверждения.',
  },
  privacy: {
    title: 'Конфиденциальность',
    body: 'Этот веб-сайт не собирает персональные данные. localStorage используется только для запоминания выбранного языка. Хостинг-провайдеры могут обрабатывать техническую информацию согласно их собственным политикам конфиденциальности.',
  },
  footer: {
    bigText: 'BEYOND NUMBERS',
    name: 'Дана Нишанбаева',
    subtitle: 'Анализ данных · Математика · Образование · Любопытство',
    university: 'Казахстанско-Британский технический университет',
    backToTop: 'Вернуться в космос',
    copyrightLead: 'Цифровая вселенная, созданная как портфолио Software Engineering',
  },
  language: { ariaLabel: 'Выбрать язык' },
};

const kk: Translation = {
  meta: {
    title: 'BEYOND NUMBERS — Дана Нишанбаева',
    description:
      'BEYOND NUMBERS — Менің цифрлық әлемім. Дана Нишанбаеваның портфолиосы: деректер аналитикасы, математика, білім беру, қызығушылық.',
    lang: 'kk',
  },
  nav: {
    about: 'Тегі',
    skills: 'Шоқжұлдыз',
    achievement: 'Әсер',
    journey: 'Траектория',
    plans: 'Жоспарлар',
    contact: 'Байланыс',
  },
  logo: 'Beyond Numbers',
  hero: {
    badge: 'Цифрлық Әлем',
    titleLine1: 'BEYOND',
    titleLine2: 'NUMBERS',
    name: 'Дана Нишанбаева',
    subtitle: 'Деректер аналитикасы · Математика · Білім беру · Қызығушылық',
    cta: 'Әлемді зерттеу',
    scroll: 'Жылжытыңыз',
  },
  about: {
    label: '01 / Тегі',
    headingParts: [
      'Сандармен қалыптасқан',
      'сандар',
      'қызығушылықпен бағытталған',
      'қызығушылық',
      'және мына сеніммен жүретін',
      'білім беру',
      'барлығын өзгертеді.',
    ],
    paragraph:
      'Мен Дана Нишанбаева, «Деректерді талдау» бағытының үшінші курс студентімін, математика, деректер және адамның оқуының қиылысын зерттеймін. Менің цифрлық әлемім мына идеяға негізделген: әр деректер жиынтығының, әр теңдеудің және әр сабақтағы сәттің артында түсінуге дайын әңгіме жатыр.',
    orbit1: 'Қызығушылық',
    orbit2: 'орбитада',
    facts: [
      { label: 'Университет', value: 'Қазақ-Британ техникалық университеті', sub: 'ҚБТУ' },
      { label: 'Оқу жылы', value: 'Үшінші курс', sub: 'Бакалавриат' },
      { label: 'Бағыты', value: 'Деректерді талдау', sub: 'Деректер ғылымы' },
      { label: 'Алдыңғы мектеп', value: 'С. Рахимов мектебі', sub: 'Негіз' },
      { label: 'Бағдар', value: 'Деректер · Математика · Білім беру', sub: 'Пәнаралық' },
    ],
  },
  skills: {
    label: '02 / Шоқжұлдыз',
    headingLead: 'Жұмысымның',
    headingEm: 'дағдылар',
    headingTail: 'орбитасында',
    description:
      'Әр пән байланысқан түйіндегі түйін — бірге олар деректер мен білім беру қиылысындағы мәселелерді шешу үшін шоқжұлдыз құрайды.',
    items: [
      { name: 'Power BI', desc: 'Интерактивті дашбордтар және бизнес-аналитика' },
      { name: 'SQL', desc: 'Реляциялық деректерді сұрау, түрлендіру және басқару' },
      { name: 'Tableau', desc: 'Визуалды аналитика және деректер сторителлингі' },
      { name: 'Веб-дамыту', desc: 'Цифрлық интерфейстер мен тәжірибелер жасау' },
      { name: 'Эд-Тех', desc: 'Білім беру технологиясы және оқудағы инновация' },
      { name: 'Python', desc: 'Деректерді талдау, скрипттер және автоматтандыру' },
    ],
  },
  achievement: {
    label: '03 / Әсер',
    badge: 'Жетістік',
    projectLabel: 'Жоба',
    projectName: 'UR MATH',
    counterSuffix: '+',
    headingLead: 'ҰБТ-ға дайындалған оқушылар',
    headingEm: 'Бірыңғай ұлттық тестілеу',
    paragraph:
      'Портфолио иесінің айтуынша, үш мыңнан астам оқушы ҰБТ-ға дайындықтан өтті — математиканы кедергіден көпірге айналдырды.',
    card1Title: 'Ауқымды наставництво',
    card1Desc:
      'Құрылымдық дайындық және адал оқыту арқылы қалыптасқан көптеген жеке жолдар.',
    card2Title: 'Деректерге негізделген оқыту',
    card2Desc:
      'Аналитикалық түсінікті педагогикалық шеберлікпен ұштастырып, оқудағы кемшіліктерді анықтау және нәтижелерді жылдамдату.',
    equation: 'Білім беру × Деректер = Өлшенетін әсер',
  },
  journey: {
    label: '04 / Траектория',
    headingLead: 'Білім арқылы',
    headingEm: 'білім',
    headingTail: 'жол',
    description:
      'Менің әлемімнің аналитикалық және шығармашылық негіздерін құрайтын пәндер шоқжұлдызы — кодтан дизайнға дейін, этикаға дейін.',
    items: [
      { name: 'C++', desc: 'Жүйелік бағдарламалау және алгоритмдік негіздер' },
      { name: 'Python', desc: 'Деректер скрипттері, талдау және ғылыми есептеулер' },
      { name: 'UI/UX дизайн', desc: 'Пайдаланушыға бағытталған интерфейс пен тәжірибе дизайны' },
      { name: 'Этикалық дизайн', desc: 'Жауапты, инклюзивті және адамға бағытталған технологиялар' },
      { name: 'АҚҚ', desc: 'Алгоритмдер және деректер құрылымдары — есептеуішті ойлау' },
    ],
    featureBadge: 'Сыртқы',
    featureTitle: 'Математика',
    featureDesc:
      'Аудиториядан тыс, математика — менің әлемімнің гравитациялық центрі, деректер, логика және әдемілікті байланыстыратын тіл. Ол менің академиялық жұмысымды да, оқуды қолжетерлік ету миссиямды да жылжытады.',
    featureTag: 'Тұрақты: қызығушылық',
  },
  plans: {
    label: '05 / Жоспарлар',
    title: 'Болашақ жоспарлар',
    body:
      '«Деректерді талдау» бағытында оқуымды жалғастыру, математика білімімді тереңдету және оқуды әр оқушы үшін қолжетімді ететін білім беру технологияларын дамыту.',
  },
  contact: {
    label: '06 / Байланыс',
    headingLead: 'Арна',
    headingEm: 'ашу',
    description:
      'Тікелей кәсіби байланыс әдісі қазіргі уақытта мақұлдауды күтуде. Расталғаннан кейін ол осында пайда болады.',
    notice:
      'Кәсіби байланыс деректері тексеруді күтуде және мақұлдағаннан кейін жарияланады.',
  },
  privacy: {
    title: 'Құпиялылық',
    body: 'Бұл веб-сайт жеке деректерді жинамайды. localStorage тек таңдалған тілді есте сақтау үшін қолданылады. Хостинг провайдерлері техникалық ақпаратты өздерінің құпиялылық саясаттарына сәйкес өңдеуі мүмкін.',
  },
  footer: {
    bigText: 'BEYOND NUMBERS',
    name: 'Дана Нишанбаева',
    subtitle: 'Деректер аналитикасы · Математика · Білім беру · Қызығушылық',
    university: 'Қазақ-Британ техникалық университеті',
    backToTop: 'Космосқа оралу',
    copyrightLead: 'Software Engineering портфолиосы ретінде жасалған цифрлық әлем',
  },
  language: { ariaLabel: 'Тілді таңдау' },
};

export const translations: Record<Language, Translation> = { kk, ru, en };

export const defaultLanguage: Language = 'kk';
