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
    'Data Analyst & Business Operations Specialist & Financist',
    'Data Analyst & Business Operations Specialist & Financist',
    'Data Analyst & Business Operations Specialist & Financist'
  ),
  tagline: L(
    'Helping businesses make accurate decisions through data analytics (Excel, SQL, Power BI, Python), financial modeling, and process automation.',
    'Помогаю принимать точные решения на основе анализа данных (Excel, SQL, Power BI, Python), финансового моделирования и автоматизации бизнес-процессов.',
    'Ma’lumotlar tahlili, (Excel, SQL, Power BI, Python), moliyaviy modellashtirish va biznes jarayonlarini avtomatlashtirish orqali aniq qarorlar qabul qilishga yordam beraman.'
  ),
  bio: L(
    'I specialize in data analysis, business intelligence, financial modeling, and building efficient automated workflows. Passionate about uncovering patterns in data, automating reporting, and delivering clear visual insights to empower strategic decision-making.',
    'Специализируюсь на анализе данных, бизнес-аналитике, финансовом моделировании и автоматизации процессов. Увлечен поиском закономерностей в данных, созданием управленческих дашбордов и предоставлением наглядных инсайтов.',
    'Ma’lumotlar tahlili, (Excel, SQL, Power BI, Python), moliyaviy modellashtirish va biznes jarayonlarini avtomatlashtirish orqali aniq qarorlar qabul qilishga yordam beraman.'
  ),
  photoURL: '/profile.jpg',
  location: 'Tashkent, Uzbekistan',
  languages: [
    { name: L('Uzbek', 'Узбекский', 'O‘zbek'), level: 'Native' },
    { name: L('Russian', 'Русский', 'Rus'), level: 'Fluent' },
    { name: L('English', 'Английский', 'Ingliz'), level: 'Professional' },
  ],
  availability: 'open',
  email: 'akrom@example.com',
  phone: '+998 90 123 45 67',
  telegram: 'https://t.me/akrom',
  linkedin: 'https://linkedin.com',
  github: 'https://github.com',
  counterProjects: 12,
  counterYears: 3,
  counterTools: 8,
};

export const initialSkills: Skill[] = [
  { id: '1', name: L('SQL & Databases', 'SQL и базы данных', 'SQL va maʼlumotlar bazalari'), category: 'databases', proficiency: 90, order: 1, published: true },
  { id: '2', name: L('Power BI & Dashboards', 'Power BI и дашборды', 'Power BI va dashboardlar'), category: 'bi', proficiency: 85, order: 2, published: true },
  { id: '3', name: L('Python (Pandas, NumPy)', 'Python (Pandas, NumPy)', 'Python (Pandas, NumPy)'), category: 'programming', proficiency: 80, order: 3, published: true },
  { id: '4', name: L('Advanced Excel', 'Продвинутый Excel', 'Mukammal Excel'), category: 'bi', proficiency: 95, order: 4, published: true },
  { id: '5', name: L('Tableau', 'Tableau', 'Tableau'), category: 'bi', proficiency: 75, order: 5, published: true },
  { id: '6', name: L('Problem Solving & Analytics', 'Аналитическое мышление', 'Muammolarni hal qilish va tahlil'), category: 'soft', proficiency: 90, order: 6, published: true },
];

export const initialProjects: Project[] = [
  {
    id: 'project-1',
    title: L('Sales & Revenue Analytics Dashboard', 'Дашборд аналитики продаж и выручки', 'Savdo va daromad tahlili paneli'),
    summary: L(
      'Interactive executive dashboard tracking revenue streams, KPIs, and customer retention metrics.',
      'Интерактивный дашборд для отслеживания выручки, KPI и показателей удержания клиентов.',
      'Daromad oqimlari, asosiy ko‘rsatkichlar (KPI) va mijozlarni saqlab qolish tahlili interaktiv paneli.'
    ),
    problem: L(
      'Management lacked real-time visibility into branch performance and customer churn.',
      'Руководству не хватало оперативной информации о работе филиалов и оттоке клиентов.',
      'Rahbariyatda filiallar faoliyati va mijozlar ketishi haqida tezkor va aniq ko‘rinish yetishmas edi.'
    ),
    approach: L(
      'Designed an automated ETL pipeline and interactive Power BI dashboard with automated alerts.',
      'Разработан автоматический ETL-пайплайн и интерактивный дашборд с уведомлениями.',
      'Avtomatlashtirilgan ETL jarayoni va tezkor maʼlumot beruvchi interaktiv vizual panel yaratildi.'
    ),
    tools: ['powerbi', 'sql', 'excel'],
    domains: ['retail', 'finance'],
    coverURL: placeholderImage('Sales Analytics Dashboard', { bg: '#1e40af' }),
    metrics: [
      { label: L('Reporting Time', 'Время отчетов', 'Hisobot vaqti'), value: '-65%', delta: 'faster' },
      { label: L('Revenue Growth', 'Рост выручки', 'Daromad o‘sishi'), value: '+18%', delta: 'YoY' },
    ],
    featured: true,
    impactScore: 95,
    date: '2026-01-15',
    order: 1,
    published: true,
  },
  {
    id: 'project-2',
    title: L('Customer Segmentation & RFM Analysis', 'Сегментация клиентов и RFM-анализ', 'Mijozlar segmentatsiyasi va RFM tahlili'),
    summary: L(
      'Behavioral customer segmentation model helping marketing target high-value cohorts.',
      'Модель поведенческой сегментации клиентов для таргетирования ценных когорт.',
      'Marketing jamoasiga eng daromadli mijozlar guruhlarini aniqlashda yordam beruvchi RFM modeli.'
    ),
    problem: L(
      'Marketing spend was distributed evenly without differentiating loyal and high-churn segments.',
      'Маркетинговый бюджет расходовался неэффективно из-за отсутствия точной сегментации.',
      'Marketing byudjeti mijozlarning xarid chastotasi va hajmiga qarab to‘g‘ri taqsimlanmagan edi.'
    ),
    approach: L(
      'Clustered 50,000+ customer records using Python and created dynamic SQL cohorts.',
      'Проведена кластеризация более 50 000 клиентов с помощью Python и SQL когорт.',
      'Python yordamida 50 000 dan ortiq mijozlar maʼlumotlari tahlil qilinib, segmentlarga ajratildi.'
    ),
    tools: ['python', 'sql'],
    domains: ['marketing', 'retail'],
    coverURL: placeholderImage('Customer RFM Analysis', { bg: '#047857' }),
    metrics: [
      { label: L('Campaign ROI', 'ROI кампаний', 'Marketing ROI'), value: '+28%', delta: 'increase' },
    ],
    featured: true,
    impactScore: 90,
    date: '2026-03-10',
    order: 2,
    published: true,
  },
];

export const initialExperience: Experience[] = [
  {
    id: 'exp-1',
    company: L('Tech & Analytics Solutions', 'Технологические и аналитические решения', 'Texnologik va analitik yechimlar'),
    role: L('Senior Data Analyst', 'Ведущий аналитик данных', 'Yetakchi maʼlumotlar tahlilchisi'),
    startDate: '2023-01',
    endDate: '',
    bullets: [
      L('Led BI dashboard development for key business stakeholders.', 'Руководил разработкой BI-дашбордов для ключевых лиц.', 'Asosiy biznes rahbarlari uchun BI dashboardlarini ishlab chiqishga rahbarlik qildi.'),
      L('Automated daily reporting workflows reducing manual effort by 70%.', 'Автоматизировал ежедневные отчеты, сократив ручной труд на 70%.', 'Kundalik hisobotlarni avtomatlashtirib, vaqt sarfini 70% ga qisqartirdi.'),
    ],
    order: 1,
    published: true,
  },
];

export const initialEducation: Education[] = [
  {
    id: 'edu-1',
    institution: L('University of Information Technologies', 'Университет информационных технологий', 'Axborot texnologiyalari universiteti'),
    degree: L('Bachelor Degree', 'Степень бакалавра', 'Bakalavr darajasi'),
    field: L('Computer Science & Information Systems', 'Информатика и информационные системы', 'Kompyuter injiniringi va axborot tizimlari'),
    startDate: '2019',
    endDate: '2023',
    description: L('Specialized in Database Management, Algorithms and Data Analysis.', 'Специализация в управлении базами данных и анализе данных.', 'Maʼlumotlar bazalarini boshqarish va tahlil yo‘nalishi.'),
    order: 1,
    published: true,
  },
];

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: L('Data Analyst Professional Certificate', 'Профессиональный сертификат аналитика данных', 'Professional maʼlumotlar tahlilchisi sertifikati'),
    issuer: 'Google / Coursera',
    date: '2023',
    order: 1,
    published: true,
  },
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    quote: L(
      'Akrom has an exceptional ability to turn messy spreadsheets into actionable executive insights.',
      'Акром обладает исключительной способностью превращать сложные таблицы в понятные бизнес-выводы.',
      'Akrom murakkab va chalkash maʼlumotlarni rahbariyat uchun aniq va tushunarli yechimlarga aylantirishda yuqori mahoratga ega.'
    ),
    author: 'Javohir Aliyev',
    role: L('Product Manager', 'Продакт-менеджер', 'Mahsulot menejeri'),
    rating: 5,
    order: 1,
    published: true,
  },
];
