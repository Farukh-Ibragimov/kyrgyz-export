export interface MainBanner {
  id: number;
  title: string;
  description: string;
  video?: string;
  image?: string;
}

export interface PathPage {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface CompanyStatistic {
  id: number;
  value: string;
  title: string;
  description: string;
  order: number;
}

export interface ExportBenefit {
  id: number;
  title: string;
  description: string;
  images: Array<{
    id: number;
    image: string;
    order: number;
  }>;
}

export interface ExportGuide {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface HeaderFooter {
  id: number;
  logo_header: string;
  logo_footer: string;
  phone: string;
  email: string;
  address: string;
  address_url: string;
  url:string;
  partners_text: string;
  instagram: string;
  telegram: string;
  youtube: string;
}

export interface MainData {
  banner?: MainBanner;
  path_pages?: PathPage[];
  statistics?: CompanyStatistic[];
  export_benefits?: ExportBenefit[];
  export_guide?: ExportGuide[];
  header_footer?: HeaderFooter[];
}

export interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  images: Array<{
    id: number;
    image: string;
  }>;
  detailed?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
}

export interface AnalyticsData {
  id: number;
  title: string;
  description: string;
  date: string;
  country: string;
  products: string;
  year: string;
  category: string;
  period?: string;
  location?: string;
  participants?: string;
  card_category?: string;
  sector?: string;
  status?: string;
  month?: string;
  images: Array<{
    id: number;
    image: string;
  }>;
  details?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
}

export interface MissionData {
  id: number;
  title: string;
  description: string;
  date: string;
  period: string;
  location: string;
  participants: string;
  card_category: string;
  sector: string;
  country: string;
  status: string;
  month: string;
  category: string;
  images: Array<{
    id: number;
    image: string;
  }>;
  details?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
}

export interface FinanceData {
  id: number;
  title: string;
  first_description: string;
  second_description: string;
  images: Array<{
    id: number;
    image: string;
  }>;
  files: Array<{
    id: number;
    title: string;
    data: string;
    pdf: string;
  }>;
}

export interface StatisticData {
  id: number;
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface Partner {
  id: number;
  title: string;
  description: string;
  date: string;
  country: number;
  country_name: string;
  images: Array<{
    id: number;
    image: string;
  }>;
  details?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
}

export interface SearchResult {
  id: number;
  title: string;
  description?: string;
  type: string;
  url?: string;
  relevance_score?: number;
  date?: string;
  data_text?: string;
  image?: string;
  images?: Array<{
    id: number;
    image: string;
  }>;
  details?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    image?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
  _meta?: {
    app: string;
    model: string;
    id: number;
  };
}

export interface ServicesCenterProfessionalService {
  id: number;
  title: string;
  top_description: string;
  down_description: string;
  image: string;
}

export interface ServicesCenterSection {
  id: number;
  title: string;
  description: string;
}

export interface ServiceCenter {
  id: number;
  title: string;
  description: string;
  date?: string;
  category?: string;
  category_name?: string;
  images?: Array<{
    id: number;
    image: string;
  }>;
  details?: Array<{
    id: number;
    title: string;
    description: string;
    pdf?: string;
    whatsapp?: string;
    telegram?: string;
    facebook?: string;
  }>;
}

export interface ServiceProviderImage {
  id: number;
  image: string;
}

export interface ServiceProviderDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string | null;
  telegram: string | null;
  facebook: string | null;
}

export interface ServiceProvider {
  id: number;
  title: string;
  description: string;
  date: string;
  category: number;
  category_name: string;
  images: ServiceProviderImage[];
  details: ServiceProviderDetail[];
}

export interface PaginatedServiceProviderResponse {
  next: string | null;
  previous: string | null;
  limit: number;
  count: number;
  total_pages: number;
  results: ServiceProvider[];
}

export interface ServiceProviderCategory {
  id: number;
  title: string;
  category?: string;
}

export interface ExportAcademy {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  country: string;
  products: string;
  year: string;
  category: string;
  links?: Array<{
    id: number;
    link_name: string;
    link: string;
  }>;
}

export interface ExportAccelerator {
  id: number;
  title: string;
  description: string;
  duration?: string;
  benefits?: string[];
  requirements?: string[];
}

export interface ExportCaravanCard {
  id: number;
  title: string;
  description: string;
  images: Array<{
    id: number;
    image: string;
  }>;
}

export interface ExportCaravanSection {
  title: string;
  card_export_caravan: ExportCaravanCard[];
}

export interface TradingHouseCard {
  id: number;
  title: string;
  description: string;
  images: Array<{
    id: number;
    image: string;
  }>;
}

export interface TradingHouseSection {
  title: string;
  trading_houses: TradingHouseCard[];
}

export interface Certification {
  id: number;
  name: string;
  description: string;
  authority?: string;
  validity_period?: string;
  requirements?: string[];
}

export interface AboutCenterSection {
  id: number;
  title: string;
  description: string;
  image?: string;
}

export interface ManagementMember {
  id: number;
  full_name: string;
  job_title: string;
  image: string;
}

export interface StaffCard {
  id: number;
  title: string;
  description: string;
  email?: string;
}

export interface Department {
  id: number;
  department: string;
  cards: StaffCard[];
}

export interface StructureItem {
  id: number;
  title: string;
  description: string;
  image: string;
  departments: Department[];
}

export interface AssistanceExporters {
  id: number;
  title: string;
  description: string;
  type: string;
  requirements?: string[];
  process?: string[];
}

export interface RexGeneralInfo {
  id: number;
  title: string;
  description: string;
  images: Array<{
    id: number;
    image: string;
  }>;
}

export interface RexVideoMaterial {
  id: number;
  video_url: string;
  thumbnail?: string;
}

export interface RexUsefulLink {
  id: number;
  title: string;
  url: string;
  description?: string;
}

export interface RexData {
  id: number;
  title: string;
  description: string;
  general_information?: RexGeneralInfo[];
  video_materials?: RexVideoMaterial[];
  useful_links?: RexUsefulLink[];
}

export interface StepResource {
  id: number;
  label: string;
  url: string;
}

export interface StepItem {
  id: number;
  order: number;
  title: string;
  description: string;
  resources: StepResource[];
}

export interface StepToExport {
  id: number;
  title: string;
  description: string;
  steps: StepItem[];
}

export interface Review {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

export interface Manual {
  id: number;
  title: string;
  pdf: string;
}

export interface Brief {
  id: number;
  title: string;
  date: string;
  file: string;
  file_size: string;
}

export interface PaginatedResponse<T> {
  count: number;
  total_pages: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface SearchParams {
  q?: string;
  page?: number;
  page_size?: number;
  type?: string;
}
