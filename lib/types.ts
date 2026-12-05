// Central type definitions for the portfolio.

export type Locale = 'en' | 'ru' | 'uz';

export type LocalizedField = {
  en: string;
  ru?: string;
  uz?: string;
};

export type ThemeMode = 'light' | 'dark';

export type Availability = 'open' | 'freelance' | 'unavailable';

// ---------- Profile ----------
export type Profile = {
  id: string;
  name: LocalizedField;
  title: LocalizedField; // animated typing
  tagline: LocalizedField;
  bio: LocalizedField; // rich text / multiline
  photoURL?: string;
  cvURL?: string;
  location?: string;
  languages?: { name: LocalizedField; level?: string }[];
  availability?: Availability;
  email?: string;
  phone?: string;
  telegram?: string;
  linkedin?: string;
  github?: string;
  // hero counters — hide when 0 / unset
  counterProjects?: number;
  counterYears?: number;
  counterTools?: number;
  counterStudents?: number;
  updatedAt?: number;
};

// ---------- Skills ----------
export type SkillCategory = 'bi' | 'programming' | 'databases' | 'finance' | 'web' | 'soft';

export type Skill = {
  id: string;
  name: LocalizedField;
  category: SkillCategory;
  icon?: string; // emoji
  proficiency: number; // 0-100
  order: number;
  published: boolean;
};

// ---------- Projects ----------
export type ProjectTool =
  | 'excel' | 'powerbi' | 'sql' | 'python' | 'tableau' | 'sheets';
export type ProjectDomain =
  | 'finance' | 'retail' | 'hr' | 'education' | 'marketing';

export type ProjectMetric = {
  label: LocalizedField;
  value: string;
  delta?: string;
  deltaLocalized?: LocalizedField;
};

export type ChartSeriesPoint = { name: string; [key: string]: string | number };

export type SliceItem = { name: LocalizedField; value: number; color?: string };

export type ProjectChart = {
  type: 'bar' | 'line' | 'area';
  data: ChartSeriesPoint[];
  series: { key: string; label: LocalizedField; color?: string }[];
  productsShare?: SliceItem[];
  regionsShare?: SliceItem[];
  clientsDistribution?: SliceItem[];
};

export type Project = {
  id: string;
  title: LocalizedField;
  summary: LocalizedField;
  problem: LocalizedField;
  approach: LocalizedField;
  results?: LocalizedField;
  tools: ProjectTool[];
  domains: ProjectDomain[];
  coverURL?: string;
  gallery?: string[];
  metrics: ProjectMetric[];
  chart?: ProjectChart;
  embedURL?: string; // Power BI / Tableau / Looker Studio
  githubURL?: string;
  liveURL?: string;
  fileURL?: string; // downloadable file
  featured?: boolean;
  impactScore?: number; // for "most impactful" sort
  date?: string; // ISO date for "newest" sort
  order: number;
  published: boolean;
};

// ---------- Experience ----------
export type Experience = {
  id: string;
  company: LocalizedField;
  role: LocalizedField;
  startDate: string;
  endDate: string; // '' for current
  bullets: LocalizedField[]; // each bullet localized
  order: number;
  published: boolean;
};

// ---------- Certificates ----------
export type Certificate = {
  id: string;
  title: LocalizedField;
  issuer: string;
  issuerLocalized?: LocalizedField;
  description?: LocalizedField;
  comingSoon?: boolean;
  date: string;
  credentialId?: string;
  verifyURL?: string;
  thumbnailURL?: string;
  fullImageURL?: string;
  order: number;
  published: boolean;
};

// ---------- Education ----------
export type Education = {
  id: string;
  institution: LocalizedField;
  degree: LocalizedField;
  field: LocalizedField;
  startDate: string;
  endDate: string;
  description?: LocalizedField;
  order: number;
  published: boolean;
};

// ---------- Testimonials ----------
export type Testimonial = {
  id: string;
  quote: LocalizedField;
  author: string;
  role?: LocalizedField;
  avatarURL?: string;
  rating?: number; // 1-5
  order: number;
  published: boolean;
};

// ---------- Blog ----------
export type BlogPost = {
  id: string;
  title: LocalizedField;
  excerpt: LocalizedField;
  body: LocalizedField; // markdown-ish plain text
  coverURL?: string;
  tags?: string[];
  date: string;
  order: number;
  published: boolean;
};

// ---------- Messages ----------
export type Message = {
  id: string;
  name: string;
  email: string;
  subject?: string;
  body: string;
  read: boolean;
  createdAt?: number;
};

// ---------- Site Settings ----------
export type SectionKey =
  | 'experience' | 'certificates' | 'education' | 'projects'
  | 'skills' | 'testimonials' | 'blog';

export type SiteSettings = {
  id: string;
  accentColor?: string; // hex
  defaultLanguage?: Locale;
  defaultTheme?: ThemeMode;
  manualSections?: Partial<Record<SectionKey, boolean>>;
  seoTitle?: string;
  seoDescription?: string;
  faviconURL?: string;
  googleAnalyticsId?: string;
  iframeAllowlist?: string[]; // domains allowed for project embeds
};
