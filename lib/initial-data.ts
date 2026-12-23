import type {
  Profile,
  Skill,
  Project,
  Experience,
  Certificate,
  Education,
  Testimonial,
  LocalizedField,
} from './types';
import { placeholderImage } from './placeholder';

function L(en: string, ru: string, uz: string): LocalizedField {
  return { en, ru, uz };
}

export const initialProfile: Profile = {
  id: 'main',
  name: L('Akrom Abduraxmatov', 'Акром Абдурахматов', 'Akrom Abduraxmatov'),
  title: L(
    'Data Analyst, Financier, BI Analyst, Business Administration Specialist',
    'Аналитик данных, финансист, BI-аналитик, специалист по бизнес-администрированию',
    'Ma’lumotlar tahlilchisi, moliyachi, BI tahlilchisi, biznes boshqaruvi mutaxassisi'
  ),
  tagline: L(
    'Helping businesses make accurate decisions through data analytics (Excel, SQL, Power BI, Python), financial modeling, and process automation.',
    'Помогаю принимать точные решения на основе анализа данных (Excel, SQL, Power BI, Python), финансового моделирования и автоматизации бизнес-процессов.',
    'Ma’lumotlar tahlili, (Excel, SQL, Power BI, Python), moliyaviy modellashtirish va biznes jarayonlarini avtomatlashtirish orqali aniq qarorlar qabul qilishga yordam beraman.'
  ),
  bio: L(
    'Financial and Data Analyst with an MBA degree (ISMA, Latvia) and 4+ years of professional experience in banking, leasing, and regional investment portfolio management. Specialized in managerial reporting automation, credit risk & NPL analysis, financial modeling, and building interactive dashboards (Excel, Power BI, SQL, Python). Proven track record of turning raw operational and financial data into strategic business solutions.',
    'Финансовый и дата-аналитик со степенью MBA (ISMA, Латвия) и опытом работы более 4 лет в банковском секторе, лизинге и управлении инвестиционными проектами. Специализируюсь на автоматизации управленческой отчётности, кредитном скоринге, анализе дебиторской задолженности и построении интерактивных дашбордов (Excel, Power BI, SQL, Python). Перевожу сырые операционные и финансовые данные в конкретные решения для роста портфеля и снижения рисков.',
    'MBA darajasiga ega (ISMA, Latviya) hamda bank, lizing va hududiy investitsiya loyihalarini boshqarish sohasida 4 yildan ortiq tajribaga ega moliyaviy va ma’lumotlar tahlilchisiman. Boshqaruv hisobotlarini avtomatlashtirish, kredit risklari va NPL monitoringi, moliyaviy modellashtirish hamda interaktiv vizual panellar (Excel, Power BI, SQL, Python) yaratishga ixtisoslashganman. Xom moliyaviy va operatsion ma’lumotlarni biznes o‘sishini ta’minlovchi aniq strategik qarorlarga aylantiraman.'
  ),
  photoURL: '/profile.jpg',
  location: 'Tashkent, Uzbekistan',
  languages: [
    { name: L('Uzbek', 'Узбекский', 'O‘zbek'), level: 'Native' },
    { name: L('Russian', 'Русский', 'Rus'), level: 'Fluent' },
    { name: L('English', 'Английский', 'Ingliz'), level: 'B2' },
  ],
  availability: 'open',
  email: 'akrom0055@mail.ru',
  phone: '+998 (91) 900-77-90',
  telegram: 'https://t.me/akrom',
  linkedin: 'https://www.linkedin.com/in/akrom-abdurakhmatov',
  github: 'https://github.com/Akrom7',
  counterProjects: 10,
  counterYears: 4,
  counterTools: 15,
};

export const initialSkills: Skill[] = [
  {
    id: 'skill-1',
    name: L('Excel', 'Excel', 'Excel'),
    category: 'bi',
    icon: '📗',
    proficiency: 92,
    order: 1,
    published: true,
  },
  {
    id: 'skill-2',
    name: L('Power BI & DAX', 'Power BI и DAX', 'Power BI va DAX'),
    category: 'bi',
    icon: '📊',
    proficiency: 87,
    order: 2,
    published: true,
  },
  {
    id: 'skill-3',
    name: L('Google Sheets & Dashboarding', 'Google Sheets и дашборды', 'Google Sheets va dashboardlar'),
    category: 'bi',
    icon: '🧮',
    proficiency: 88,
    order: 3,
    published: true,
  },
  {
    id: 'skill-4',
    name: L('SQL', 'SQL', 'SQL'),
    category: 'databases',
    icon: '🐘',
    proficiency: 85,
    order: 4,
    published: true,
  },
  {
    id: 'skill-5',
    name: L('Data Cleaning & EDA', 'Очистка данных и EDA', 'Ma’lumotlarni tozalash va EDA'),
    category: 'bi',
    icon: '🧹',
    proficiency: 94,
    order: 5,
    published: true,
  },
  {
    id: 'skill-6',
    name: L('Python', 'Python', 'Python'),
    category: 'programming',
    icon: '🐍',
    proficiency: 78,
    order: 6,
    published: true,
  },
  {
    id: 'skill-7',
    name: L('Git & GitHub', 'Git и GitHub', 'Git va GitHub'),
    category: 'programming',
    icon: '🔀',
    proficiency: 79,
    order: 7,
    published: true,
  },
  {
    id: 'skill-8',
    name: L('Credit Portfolio & NPL Management', 'Кредитный портфель и управление NPL', 'Kredit portfeli va NPL boshqaruvi'),
    category: 'finance',
    icon: '🏦',
    proficiency: 94,
    order: 8,
    published: true,
  },
  {
    id: 'skill-9',
    name: L('Financial & KPI Modeling', 'Финансовое моделирование и KPI', 'Moliyaviy va KPI modellashtirish'),
    category: 'finance',
    icon: '📈',
    proficiency: 92,
    order: 9,
    published: true,
  },
  {
    id: 'skill-10',
    name: L('Investment & Leasing Analysis', 'Анализ инвестиций и лизинга', 'Investitsiya va lizing tahlili'),
    category: 'finance',
    icon: '💼',
    proficiency: 90,
    order: 10,
    published: true,
  },
  {
    id: 'skill-11',
    name: L('IABS & Banking Operations', 'АИБС и банковские операции', 'iABS va bank operatsiyalari'),
    category: 'finance',
    icon: '🏛️',
    proficiency: 88,
    order: 11,
    published: true,
  },
  {
    id: 'skill-12',
    name: L('CRM & Client Portfolio Management', 'CRM и управление клиентским портфелем', 'CRM va mijozlar portfelini boshqarish'),
    category: 'finance',
    icon: '🤝',
    proficiency: 90,
    order: 12,
    published: true,
  },
  {
    id: 'skill-13',
    name: L('Microsoft Office Suite', 'Пакет Microsoft Office', 'Microsoft Office to‘plami'),
    category: 'finance',
    icon: '🗂️',
    proficiency: 93,
    order: 13,
    published: true,
  },
  {
    id: 'skill-14',
    name: L('Reporting Automation & Cost Control', 'Автоматизация отчётности и контроль затрат', 'Hisobotlarni avtomatlashtirish va xarajatlarni nazorat qilish'),
    category: 'finance',
    icon: '⚙️',
    proficiency: 89,
    order: 14,
    published: true,
  },
];

export const initialSoftSkills: LocalizedField[] = [
  L('Stakeholder & Client Negotiation', 'Переговоры с заинтересованными сторонами и клиентами', 'Hamkorlar va mijozlar bilan muzokara'),
  L('Executive & Cross-Functional Communication', 'Коммуникация с руководством и смежными отделами', 'Rahbariyat va bo‘limlararo muloqot'),
  L('Ownership & Result Orientation', 'Ответственность и ориентация на результат', 'Mas’uliyat va natijaga yo‘naltirilganlik'),
  L('Analytical Problem Solving', 'Аналитическое решение проблем', 'Muammolarni tahliliy hal qilish'),
  L('Operational Management & Process Alignment', 'Операционное управление и организация процессов', 'Operatsion başqaruv va jarayonlarni tartiblaş'),
  L('Decision Making & Adaptability', 'Принятие решений и адаптивность', 'Qaror qabul qiliş va moslaşuvçanlik'),
];

export const initialProjects: Project[] = [
  {
    id: 'project-credit-portfolio',
    title: L(
      'Bank Loan Portfolio & Revenue Analytics',
      'Анализ кредитного портфеля и доходности банка',
      'Bank kredit portfeli va daromad tahlili'
    ),
    summary: L(
      'Interactive executive dashboard analyzing 2025 bank credit portfolio ($505.76M), annual revenue ($3.19M), and client segments across months, loan products, and regions.',
      'Интерактивный дашборд для комплексного анализа кредитного портфеля ($505.76M), годового дохода ($3.19M) и динамики кредитования по 49 клиентам.',
      '2025-yilgi bank kredit portfeli ($505.76M), yillik daromad ($3.19M) va 49 ta mijoz segmentatsiyasini oylar, kredit turlari hamda hududlar kesimida tahlil qiluvchi interaktiv boshqaruv paneli.'
    ),
    problem: L(
      'Credit portfolio, profitability, and client data were scattered across disparate branches, lacking rapid monitoring of monthly volatility and regional risks.',
      'Данные по кредитному портфелю, доходности и клиентам велись разрозненно, отсутствовал оперативный мониторинг ежемесячной динамики и рисков.',
      'Turli filiallarning kredit portfeli, daromadliligi va mijozlar to‘g‘risidagi ma’lumotlar tarqoq holda yuritilar, oylik dinamika va risklarni tezkor monitoring qilish imkoni cheklangan edi.'
    ),
    approach: L(
      'An analytical model for 2025 loan portfolio, revenue, and client segmentation was built in Excel; monthly volume dynamics, credit product shares, and regional revenues were unified.',
      '2025-yilgi kredit portfeli, daromadlar va mijozlar segmentatsiyasi bo‘yicha Excel tahliliy modeli yaratildi; oylik hajm dinamikasi, kredit turlari ulushi va hududiy daromadlar yagona tizimga birlashtirildi.',
      '2025-yilgi kredit portfeli, daromadlar va mijozlar segmentatsiyasi bo‘yicha Excel tahliliy modeli yaratildi; oylik hajm dinamikasi, kredit turlari ulushi va hududiy daromadlar yagona tizimga birlashtirildi.'
    ),
    results: L(
      'Monthly volatility across loan portfolio ($505.76M), annual revenue ($3.19M), and clients (49) was established (peak in Aug & Oct — $58M), enabling product and regional control.',
      'Kredit portfeli ($505.76M), yillik daromad ($3.19M) va mijozlar soni (49 ta) bo‘yicha oylik tebranishlar (avgust va oktabrda eng yuqori — 58 mln) aniqlanib, mahsulot hamda hudud kesimida nazorat qilish yo‘lga qo‘yildi.',
      'Kredit portfeli ($505.76M), yillik daromad ($3.19M) va mijozlar soni (49 ta) bo‘yicha oylik tebranishlar (avgust va oktabrda eng yuqori — 58 mln) aniqlanib, mahsulot hamda hudud kesimida nazorat qilish yo‘lga qo‘yildi.'
    ),
    tools: ['excel', 'powerbi', 'sql', 'python'],
    domains: ['finance', 'retail'],
    coverURL: '/projects/credit-dashboard.png',
    gallery: ['/projects/credit-dashboard.png'],
    metrics: [
      { label: L('Credit Portfolio', 'Кредитный портфель', 'Kredit portfeli'), value: '$505.8M', delta: '2025-yil tahliliy ko‘rsatkichi', deltaLocalized: L('2025 analysis metric', 'Показатель анализа за 2025 год', '2025-yil tahliliy ko‘rsatkichi') },
      { label: L('Borrowers', 'Заёмщики', 'Qarz oluvchilar'), value: '49', delta: 'Qamrab olingan mijozlar soni', deltaLocalized: L('Clients covered', 'Охвачено клиентов', 'Qamrab olingan mijozlar') },
      { label: L('Total Revenue', 'Общий доход', 'Jami daromad'), value: '$3.19M', delta: 'Mahsulot va hududlar kesimida', deltaLocalized: L('By products and regions', 'По продуктам и регионам', 'Mahsulotlar va hududlar kesimida') },
    ],
    chart: {
      type: 'bar',
      data: [
        { name: 'Янв', amount: 41, yieldIndex: 3.2, activity: 36 },
        { name: 'Фев', amount: 33, yieldIndex: 2.8, activity: 30 },
        { name: 'Мар', amount: 42, yieldIndex: 3.4, activity: 38 },
        { name: 'Апр', amount: 33, yieldIndex: 2.7, activity: 29 },
        { name: 'Май', amount: 40, yieldIndex: 3.1, activity: 35 },
        { name: 'Июн', amount: 38, yieldIndex: 3.0, activity: 33 },
        { name: 'Июл', amount: 34, yieldIndex: 2.9, activity: 31 },
        { name: 'Авг', amount: 58, yieldIndex: 4.5, activity: 48 },
        { name: 'Сен', amount: 51, yieldIndex: 4.1, activity: 44 },
        { name: 'Окт', amount: 58, yieldIndex: 4.6, activity: 49 },
        { name: 'Ноя', amount: 45, yieldIndex: 3.6, activity: 40 },
        { name: 'Дек', amount: 32, yieldIndex: 2.6, activity: 28 },
      ],
      series: [
        { key: 'amount', label: L('Amount (million)', 'Сумма (млн)', 'Miqdor (mln)'), color: '#0d9488' },
        { key: 'yieldIndex', label: L('Yield index', 'Индекс доходности', 'Daromadlilik indeksi'), color: '#2563eb' },
        { key: 'activity', label: L('Activity', 'Активность', 'Faollik'), color: '#f59e0b' },
      ],
      productsShare: [
        { name: L('Business loan', 'Бизнес-кредит', 'Biznes krediti'), value: 23, color: '#0d9488' },
        { name: L('Consumer loan', 'Потребительский кредит', 'Iste’mol krediti'), value: 21, color: '#0284c7' },
        { name: L('Mortgage', 'Ипотека', 'Ipoteka'), value: 21, color: '#2563eb' },
        { name: L('Credit card', 'Кредитная карта', 'Kredit kartasi'), value: 17, color: '#7c3aed' },
        { name: L('Auto loan', 'Автокредит', 'Avtokredit'), value: 17, color: '#f59e0b' },
      ],
      regionsShare: [
        { name: L('Tashkent', 'Ташкент', 'Toshkent'), value: 37, color: '#0d9488' },
        { name: L('Moscow', 'Москва', 'Moskva'), value: 34, color: '#0284c7' },
        { name: L('Almaty', 'Алматы', 'Olmaota'), value: 29, color: '#2563eb' },
      ],
      clientsDistribution: [
        { name: L('Consumer loan', 'Потребительский кредит', 'Iste’mol krediti'), value: 43, color: '#0284c7' },
        { name: L('Mortgage', 'Ипотека', 'Ipoteka'), value: 42, color: '#2563eb' },
        { name: L('Business loan', 'Бизнес-кредит', 'Biznes krediti'), value: 41, color: '#0d9488' },
        { name: L('Auto loan', 'Автокредит', 'Avtokredit'), value: 38, color: '#f59e0b' },
        { name: L('Credit card', 'Кредитная карта', 'Kredit kartasi'), value: 36, color: '#7c3aed' },
      ],
    },
    githubURL: 'https://github.com/akrom7/bank-credit-analysis',
    featured: true,
    impactScore: 100,
    date: '2025-12-01',
    order: 1,
    published: true,
  },
  {
    id: 'project-aviatickets',
    title: L(
      'Aviatickets — Airline Ticket Sales Analytics',
      'Aviatickets — аналитика продаж авиабилетов',
      'Aviatickets — aviabiletlar sotuvi bo‘yicha analitik tahlil'
    ),
    summary: L(
      'Interactive analysis of airline ticket sales by carrier, country, route, month, and passenger age group.',
      'Интерактивный анализ продаж авиабилетов по авиакомпаниям, странам, маршрутам, месяцам и возрастным группам.',
      'Aviabiletlar savdosini aviakompaniya, mamlakat, yo‘nalish, oy va yo‘lovchilar yoshi kesimida interaktiv tahlil qilish.'
    ),
    problem: L(
      'Sales totals and trends across airlines, countries, and routes were not visible together in a single view.',
      'Сводные показатели и динамика продаж по авиакомпаниям, странам и маршрутам не были собраны в одном представлении.',
      'Aviakompaniyalar, mamlakatlar va yo‘nalishlar bo‘yicha sotuvlar hamda ularning dinamikasi yagona ko‘rinishda jamlanmagan edi.'
    ),
    approach: L(
      'The dashboard brings together the displayed airline, country, route, monthly, and age-group breakdowns.',
      'Дашборд объединяет отображённые срезы по авиакомпаниям, странам, маршрутам, месяцам и возрастным группам.',
      'Dashboard aviakompaniya, mamlakat, yo‘nalish, oy va yosh guruhlari bo‘yicha ko‘rsatilgan tahlillarni birlashtiradi.'
    ),
    tools: ['powerbi', 'excel'],
    domains: ['retail'],
    coverURL: '/projects/aviatickets-dashboard.png',
    gallery: ['/projects/aviatickets-dashboard.png'],
    metrics: [
      { label: L('Total sales', 'Общие продажи', 'Jami sotuv'), value: '$5.8M', delta: 'Displayed total', deltaLocalized: L('Displayed total', 'Общая сумма на дашборде', 'Dashboardda ko‘rsatilgan jami') },
      { label: L('Uzbekistan sales', 'Продажи в Узбекистане', 'O‘zbekistondagi sotuv'), value: '$2.2M', delta: 'Country breakdown', deltaLocalized: L('Country breakdown', 'По стране', 'Mamlakat kesimida') },
      { label: L('Air Astana sales', 'Продажи Air Astana', 'Air Astana sotuvlari'), value: '$2.5M', delta: 'Airline breakdown', deltaLocalized: L('Airline breakdown', 'По авиакомпании', 'Aviakompaniya kesimida') },
    ],
    chart: {
      type: 'bar',
      data: [
        { name: 'UzAir', amount: 1.4 },
        { name: 'Аэрофлот', amount: 1.9 },
        { name: 'Air Astana', amount: 2.5 },
      ],
      series: [
        { key: 'amount', label: L('Sales (million $)', 'Продажи (млн $)', 'Sotuv (mln $)'), color: '#f59e0b' },
      ],
    },
    githubURL: 'https://github.com/akrom7/aviatickets',
    featured: true,
    order: 2,
    published: true,
  },
  {
    id: 'project-employee-kpi',
    title: L(
      'Employee KPI Analysis — FMCG Sales, Visits & Motivation/Monthly Salary Model',
      'Анализ KPI — продажи FMCG, визиты, мотивация и модель месячной оплаты',
      'Xodimlar KPI tahlili — FMCG savdo KPI, tashrif, motivatsiya va oylik maosh modeli'
    ),
    summary: L(
      'Sales and visit performance dashboard for FMCG field teams, based on the displayed plan and actual KPI totals.',
      'Дашборд продаж и посещений торговых команд FMCG на основе отображённых плановых и фактических итоговых KPI.',
      'FMCG savdo xodimlari uchun rasmda ko‘rsatilgan reja va fakt KPIlar asosidagi sotuv hamda tashriflar dashboardi.'
    ),
    problem: L(
      'Managers need a consolidated view of sales and field-visit plan completion across employees and regions.',
      'Руководителям нужен сводный контроль выполнения планов продаж и визитов по сотрудникам и регионам.',
      'Rahbarlarga xodimlar va hududlar kesimida sotuv hamda tashrif rejalarining bajarilishini jamlangan holda ko‘rish zarur.'
    ),
    approach: L(
      'The dashboard presents the source table’s overall sales and visit targets, actuals, and completion rates; no salary formula is inferred.',
      'Дашборд показывает общие планы, фактические показатели и выполнение по продажам и визитам; формула зарплаты не предполагается.',
      'Dashboard jadvaldagi jami sotuv va tashrif rejalari, faktlari hamda bajarilish foizlarini ko‘rsatadi; maosh formulasi taxmin qilinmaydi.'
    ),
    tools: ['excel', 'powerbi'],
    domains: ['retail', 'hr'],
    coverURL: '/projects/kpi-dashboard.jpg',
    gallery: ['/projects/kpi-dashboard.jpg'],
    metrics: [
      { label: L('Actual sales', 'Фактические продажи', 'Amaldagi sotuv'), value: '1,133,739', delta: 'Source table total', deltaLocalized: L('Source table total', 'Итого по исходной таблице', 'Manba jadvaldagi jami') },
      { label: L('Sales plan completion', 'Выполнение плана продаж', 'Sotuv rejasi bajarilishi'), value: '72%', delta: 'Source table total', deltaLocalized: L('Source table total', 'Итого по исходной таблице', 'Manba jadvaldagi jami') },
      { label: L('Visit plan completion', 'Выполнение плана визитов', 'Tashrif rejasi bajarilishi'), value: '74%', delta: 'Source table total', deltaLocalized: L('Source table total', 'Итого по исходной таблице', 'Manba jadvaldagi jami') },
    ],
    chart: {
      type: 'bar',
      data: [
        { name: 'Sotuv', yieldIndex: 72 },
        { name: 'Tashrif', yieldIndex: 74 },
      ],
      series: [
        { key: 'yieldIndex', label: L('Plan completion (%)', 'Выполнение плана (%)', 'Reja bajarilishi (%)'), color: '#0d9488' },
      ],
    },
    githubURL: 'https://github.com/akrom7/Xodimlar-KPI-tahlili',
    featured: true,
    order: 3,
    published: true,
  },
];

export const initialExperience: Experience[] = [
  {
    id: 'exp-6',
    company: L('“BTS Express Cargo Servis” LLC', 'ООО «BTS Express Cargo Servis»', '“BTS Express Cargo Servis” MCHJ'),
    role: L(
      'Qizirik District Manager, Surkhandarya',
      'Менеджер Кизирикского района Сурхандарьинской области',
      'Surxondaryo Qiziriq tumani menejeri'
    ),
    startDate: '2025-10',
    endDate: '',
    bullets: [
      L(
        'I manage the daily operations of the district courier and postal service branch, customer service, and accounting discipline. I have streamlined shipment intake and delivery, established responsive customer communication, and made branch information clear and accessible to district customers, ensuring a steady workflow.',
        'Я организовал ежедневную работу районного филиала курьерской и почтовой службы, обслуживание клиентов и платёжную дисциплину. Я упростил порядок приёма и выдачи отправлений, наладил оперативную связь с клиентами и сделал информацию о филиале понятной и доступной жителям района, обеспечивая стабильный рабочий процесс.',
        'Tumanda kuryerlik va pochta xizmati filialining kundalik ish jarayonlari, mijozlarga xizmat ko‘rsatish va hisob-kitob intizomini yo‘lga qo‘ydim. Jo‘natmalarni qabul qilish va topshirish tartibini soddalashtirish, mijozlar bilan tezkor aloqani yo‘lga qo‘yish hamda filial ma’lumotlarini tuman mijozlari uchun qulay va aniq qilish orqali barqaror ish oqimini ta’minlamoqdaman.'
      ),
    ],
    order: 0,
    published: true,
  },
  {
    id: 'exp-1',
    company: L('OOO "HAMKOR MAZ LIZING"', 'ООО "HAMKOR MAZ LIZING"', 'MChJ "HAMKOR MAZ LIZING"'),
    role: L('Lead Specialist / Financial Analyst', 'Ведущий специалист / Финансовый аналитик', 'Yetakchi mutaxassis / Moliyaviy tahlilchi'),
    startDate: '2024-08',
    endDate: '2025-10',
    bullets: [
      L(
        'I developed and implemented an automated Excel model for daily credit/leasing repayment schedule calculations, eliminating manual errors and drastically reducing document turnaround.',
        'Я разработал и внедрил автоматизированную модель расчёта ежедневных графиков погашения кредитов/лизинга, сократив время подготовки документов и исключив ошибки ручного ввода.',
        'Kredit va lizing to‘lov jadvallarini kunlik avtomatlashtirilgan hisoblash modelini ishlab chiqdim va joriy qildim, hujjat tayyorlash vaqtini qisqartirdim hamda hisoblash xatolarini bartaraf etdim.'
      ),
      L(
        'I conducted thorough financial analysis and solvency assessments for corporate and private leasing clients across commercial vehicles, machinery, and real estate.',
        'Я проводил финансовый анализ и оценивал платёжеспособность клиентов при лизинге спецтехники, сельхозтехники, автотранспорта и недвижимости.',
        'Maxsus texnika, qishloq xo‘jaligi texnikasi, transport va ko‘chmas mulk lizingi bo‘yicha mijozlarning moliyaviy tahlilini o‘tkazdim va to‘lov qobiliyatini baholadim.'
      ),
      L(
        'I managed corporate client deals, generating an annual financing volume of 1.0–1.5 billion UZS.',
        'Я привлекал и оформлял сделки для корпоративных клиентов, обеспечив годовой объём финансирования на уровне 1–1,5 млрд сум.',
        'Korporativ mijozlar bilan samarali shartnomalar tuzib, yillik moliyalashtirish hajmini 1–1.5 mlrd so‘m darajasida ta’minladim.'
      ),
    ],
    order: 1,
    published: true,
  },
  {
    id: 'exp-2',
    company: L('TBC Bank', 'ТБС банк', 'TBC Bank'),
    role: L('Debt Recovery & Collection Specialist', 'Специалист по взысканию задолженности', 'Qarz undirish bo‘yicha mutaxassis'),
    startDate: '2024-05',
    endDate: '2024-08',
    bullets: [
      L(
        'I secured a 75–80% recovery rate on delinquent receivables across the assigned credit portfolio.',
        'Я обеспечил возврат 75–80% дебиторской задолженности по закреплённому кредитному портфелю.',
        'Biriktirilgan kredit portfeli bo‘yicha debitorlik qarzlarining 75–80% qaytarilishini ta’minladim.'
      ),
      L(
        'I segmented and analyzed a daily customer base of up to 300 accounts, identifying high-risk delinquency cohorts and optimizing communication scripts.',
        'Я ежедневно обрабатывал и сегментировал базу до 300 клиентов, выявлял приоритетные сегменты просрочки и оптимизировал скрипты взаимодействия.',
        'Har kuni 300 tagacha mijozlar bazasini tahlil qilib, muddati o‘tgan to‘lovlar segmentlarini aniqladim va mijozlar bilan aloqa strategiyasini optimallashtirdim.'
      ),
    ],
    order: 2,
    published: true,
  },
  {
    id: 'exp-3',
    company: L('Kizirik District Administration', 'Кизирикский районный Хокимият', 'Qiziriq tumani hokimligi'),
    role: L('Assistant to the Khokim in Mahalla', 'Помощник хокима в махалле', 'Mahallada hokim yordamchisi'),
    startDate: '2024-02',
    endDate: '2024-05',
    bullets: [
      L(
        'I analyzed business plans and facilitated preferential financing for 35 entrepreneurs totaling 785 million UZS, creating 56 new jobs.',
        'Я проанализировал бизнес-планы и организовал выдачу льготных кредитов для 35 предпринимателей на сумму 785 млн сум, обеспечив занятость 56 граждан.',
        '35 nafar tadbirkorning biznes-rejalarini tahlil qildim, 785 mln so‘m imtiyozli kreditlar ajratilishini tashkil etdim va 56 nafar fuqaroning bandligini ta’minladim.'
      ),
      L(
        'I formed, structured, and verified the primary household and business database on the online-mahalla.uz state digital platform.',
        'Я сформировал, структурировал и верифицировал базу данных домохозяйств и предпринимателей на платформе online-mahalla.uz.',
        'online-mahalla.uz davlat platformasida xonadonlar va tadbirkorlik subyektlarining yagona ma’lumotlar bazasini shakllantirdim va verifikatsiyadan o‘tkazdim.'
      ),
    ],
    order: 3,
    published: true,
  },
  {
    id: 'exp-4',
    company: L('JSCB "Qishloq Qurilish Bank"', 'АО «Кишлок Курилиш Банк»', '"Qishloq Qurilish Bank" ATB'),
    role: L('Credit Monitoring Specialist (1st Category)', 'Первоклассный специалист отдела кредитного мониторинга', 'Kredit monitoringi bo‘limi 1-toifali mutaxassisi'),
    startDate: '2020-06',
    endDate: '2021-08',
    bullets: [
      L(
        'I reduced the Non-Performing Loans (NPL) share by 85% in the assigned portfolio through systematic tracking and preventive borrower engagement.',
        'Я сократил долю проблемных кредитов (NPL) в кредитном портфеле на 85% за счёт системного мониторинга платежей и превентивной работы с заёмщиками.',
        'Tizimli monitoring va preventiv ishlar orqali biriktirilgan kredit portfelidagi muammoli kreditlar (NPL) ulushini 85% ga qisqartirdim.'
      ),
      L(
        'I conducted regular portfolio risk assessments and prepared comprehensive evidence packages for judicial resolution.',
        'Я регулярно проводил оценку рисков портфеля и готовил доказательную базу для передачи безнадёжных долгов в суд.',
        'Kredit portfeli bo‘yicha muntazam risk-tahlillar o‘tkazdim va huquqiy tartibda undirish uchun hujjatlar bazasini tayyorladim.'
      ),
    ],
    order: 4,
    published: true,
  },
  {
    id: 'exp-5',
    company: L('Surkhandarya Regional Investment Department', 'Управление инвестиций Сурхандарьинской области', 'Surxondaryo viloyati Investitsiyalar boshqarmasi'),
    role: L('Lead Specialist', 'Ведущий специалист', 'Yetakchi mutaxassis'),
    startDate: '2019-07',
    endDate: '2020-03',
    bullets: [
      L(
        'I monitored the execution of 1,247 regional investment projects valued at 32.5 billion UZS across sectors and districts.',
        'Я контролировал реализацию 1 247 региональных инвестиционных проектов общей стоимостью 32,5 млрд сум в разрезе районов и отраслей.',
        'Qiymati 32.5 mlrd so‘m bo‘lgan 1 247 ta hududiy investitsiya loyihasining tarmoqlar va tumanlar kesimida amalga oshirilishini nazorat qildim.'
      ),
      L(
        'I conducted daily analytics on capital absorption KPIs and prepared comprehensive progress reports for regional leadership.',
        'Я ежедневно анализировал сводные показатели (KPI освоения средств, сроки) и готовил аналитические отчёты для руководства.',
        'Jamlanma ko‘rsatkichlarni (mablag‘larni o‘zlashtirish KPI, topshirish muddatlari) kunlik tahlil qilib, viloyat rahbariyati uchun tahliliy hisobotlar tayyorladim.'
      ),
    ],
    order: 5,
    published: true,
  },
];

export const initialEducation: Education[] = [
  {
    id: 'edu-1',
    institution: L(
      'ISMA University of Applied Sciences (Riga, Latvia)',
      'ISMA, Informācijas sistēmu menedžmenta augstskola (Рига, Латвия)',
      'Latviya Respublikasi ISMA universiteti'
    ),
    degree: L('MBA student', 'Студент MBA', 'MBA talabasi'),
    field: L('', '', ''),
    startDate: '2021-09',
    endDate: '2023-10',
    description: L(
      'Specialized in Strategic Management, Corporate Finance, and Analytical Decision Support.',
      'Специализация: стратегический менеджмент, корпоративные финансы и аналитика для бизнеса.',
      'Strategik boshqaruv, korporativ moliya va biznes tahlili yo‘nalishi.'
    ),
    order: 1,
    published: true,
  },
  {
    id: 'edu-2',
    institution: L('Termez State University', 'Термезский государственный университет', 'Termiz Davlat Universiteti'),
    degree: L(
      'Student, Faculty of Economics and Tourism',
      'Студент факультета экономики и туризма',
      'Iqtisodiyot va turizm fakulteti talabasi'
    ),
    field: L('', '', ''),
    startDate: '2015-09',
    endDate: '2019-06',
    description: L(
      'Foundation in economic theory, accounting, statistical analysis, and banking operations.',
      'Фундаментальная подготовка по экономической теории, бухучету, статистике и банковскому делу.',
      'Iqtisodiyot nazariyasi, buxgalteriya hisobi, statistika va bank ishi asoslari.'
    ),
    order: 2,
    published: true,
  },
  {
    id: 'edu-3',
    institution: L('Qadam Education', 'Qadam Education', 'Qadam Education'),
    degree: L('Professional Qualification Course', 'Профессиональный курс переподготовки', 'Kasbiy malaka oshirish kursi'),
    field: L('Data Analytics (Excel, SQL, Power BI, Python)', 'Аналитика данных (Excel, SQL, Power BI, Python)', 'Ma’lumotlar tahlili (Excel, SQL, Power BI, Python)'),
    startDate: '2026-06',
    endDate: '2026-12',
    description: L(
      'In-depth practical training in modern business intelligence, exploratory data analysis, and dashboard architecture.',
      'Интенсивная практическая программа по BI-аналитике, обработке больших данных и построению дашбордов.',
      'Zamonaviy biznes tahlili, ma’lumotlarni qayta ishlash va dashboard arxitekturasi bo‘yicha intensiv amaliy dastur.'
    ),
    order: 3,
    published: true,
  },
];

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: L(
      'Data Analytics Certificate (Zero to Junior)',
      'Сертификат по аналитике данных (с нуля до Junior)',
      'Data Analitika: 0 dan Juniorgacha sertifikati'
    ),
    issuer: 'Qadam Education',
    issuerLocalized: L('Qadam Education', 'Qadam Education', 'Qadam Education'),
    description: L(
      'Successfully completed the Data Analytics: Zero to Junior course.',
      'Успешно завершён курс «Аналитика данных: с нуля до Junior».',
      '“Data Analitika: 0 dan Juniorgacha” kursi muvaffaqiyatli tamomlangan.'
    ),
    date: '2026-12-22',
    order: 1,
    published: true,
    comingSoon: false,
    thumbnailURL: '/certificates/data-analytics-certificate.webp',
    fullImageURL: '/certificates/data-analytics-certificate.webp',
  },
  {
    id: 'cert-2',
    title: L(
      'Master’s Diploma in Business Administration (MBA)',
      'Диплом магистра делового администрирования (MBA)',
      'Biznes boshqaruvi bo‘yicha magistr diplomi (MBA)'
    ),
    issuer: 'ISMA',
    issuerLocalized: L(
      'ISMA University of Applied Sciences, Riga',
      'Университет прикладных наук ISMA, Рига',
      'ISMA Amaliy fanlar universiteti, Riga'
    ),
    description: L(
      'Professional Master Degree in Business Administration and qualification of Organisational Manager.',
      'Профессиональная степень магистра делового администрирования и квалификация руководителя организации.',
      'Biznes boshqaruvi bo‘yicha professional magistr darajasi va tashkilot rahbari malakasi.'
    ),
    date: '2023-06-30',
    order: 2,
    published: true,
    thumbnailURL: '/certificates/diplom_magistr.jpg',
    fullImageURL: '/certificates/diplom_magistr.jpg',
  },
  {
    id: 'cert-3',
    title: L(
      'Bachelor’s Diploma in Finance',
      'Диплом бакалавра по финансам',
      'Moliya yo‘nalishi bo‘yicha bakalavr diplomi'
    ),
    issuer: 'Termez State University',
    issuerLocalized: L(
      'Termez State University',
      'Термезский государственный университет',
      'Termiz Davlat Universiteti'
    ),
    description: L(
      'Bachelor’s degree diploma awarded in Finance.',
      'Диплом бакалавра по направлению «Финансы».',
      'Moliya yo‘nalishi bo‘yicha berilgan bakalavr diplomi.'
    ),
    date: '2019-07-06',
    order: 3,
    published: true,
    thumbnailURL: '/certificates/diplom_bakalavr.jpg',
    fullImageURL: '/certificates/diplom_bakalavr.jpg',
  },
  {
    id: 'cert-4',
    title: L(
      'IELTS Academic Certificate',
      'Сертификат IELTS Academic',
      'IELTS Academic sertifikati'
    ),
    issuer: 'IELTS · British Council · IDP · Cambridge English',
    issuerLocalized: L(
      'IELTS · British Council · IDP · Cambridge English',
      'IELTS · British Council · IDP · Cambridge English',
      'IELTS · British Council · IDP · Cambridge English'
    ),
    description: L(
      'Academic test report. Overall band score: 6.0 (CEFR B2).',
      'Результат академического теста: общий балл 6.0 (уровень CEFR B2).',
      'Akademik test natijasi: umumiy ball 6.0 (CEFR B2 darajasi).'
    ),
    date: '2019-05-11',
    order: 4,
    published: true,
    thumbnailURL: '/certificates/IELST_sertificate.jpg',
    fullImageURL: '/certificates/IELST_sertificate.jpg',
  },
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    quote: L(
      'Akrom demonstrated remarkable precision in automating our leasing amortization tables, completely eliminating calculation errors and boosting operational velocity.',
      'Акром продемонстрировал высочайший уровень профессионализма при автоматизации графиков лизинга, полностью исключив ошибки и ускорив оформление сделок.',
      'Akrom lizing to‘lov jadvallarini avtomatlashtirishda yuqori aniqlik va mahorat ko‘rsatdi, hisob-kitobdagi xatoliklarga barham berib, hujjat aylanishini sezilarli darajada tezlashtirdi.'
    ),
    author: 'HAMKOR MAZ LIZING Rahbariyati',
    role: L('Operations Director', 'Операционный директор', 'Operatsion direktor'),
    rating: 5,
    order: 1,
    published: true,
  },
  {
    id: 'test-2',
    quote: L(
      'His analytical insights and credit risk monitoring directly reduced our NPL exposure by 85%. An exceptional data and financial specialist.',
      'Его аналитический подход и системный кредитный мониторинг позволили нам снизить долю NPL на 85%. Отличный специалист по данным и финансам.',
      'Uning tahliliy yondashuvi va kredit risklarini tizimli monitoring qilishi NPL ulushini 85% ga qisqartirishimizga to‘g‘ridan-to‘g‘ri yordam berdi. Ajoyib mutaxassis.'
    ),
    author: 'Kredit monitoringi departamenti',
    role: L('Department Head', 'Руководитель департамента', 'Departament boshlig‘i'),
    rating: 5,
    order: 2,
    published: true,
  },
];
