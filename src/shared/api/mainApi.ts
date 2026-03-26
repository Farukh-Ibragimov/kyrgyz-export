import { $mainApi } from '@shared/lib/requester';

export interface BannerMain {
  id: number;
  title: string;
  description: string;
  video: string;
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

export interface ExportBenefitImage {
  id: number;
  image: string;
  order: number;
}

export interface ExportBenefit {
  id: number;
  title: string;
  description: string;
  images: ExportBenefitImage[];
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
  partners_text: string;
  instagram: string;
  telegram: string;
  youtube: string;
}

export interface NewsImage {
  id: number;
  image: string;
}

export interface NewsDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string | null;
  telegram: string | null;
  facebook: string | null;
}

export interface News {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
  images: NewsImage[];
  detailed: NewsDetail[];
}

export interface MissionImage {
  id: number;
  image: string;
}

export interface MissionDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string | null;
  telegram: string | null;
  facebook: string | null;
}

export interface Mission {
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
  images: MissionImage[];
  details: MissionDetail[];
}

export interface ProductAnalyticsImage {
  id: number;
  image: string;
}

export interface ProductAnalytics {
  id: number;
  title: string;
  description: string;
  date: string;
  country: string;
  products: string;
  year: string;
  category: string;
  images: ProductAnalyticsImage[];
}

export interface AnalyticsBanner {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface AnalyticsFilter {
  id: number;
  name: string;
}

export interface AnalyticsFilters {
  products: AnalyticsFilter[];
  countries: AnalyticsFilter[];
  years: AnalyticsFilter[];
  categories: AnalyticsFilter[];
}

export interface ExportAcademyImage {
  id: number;
  image: string;
}

export interface ExportAcademyCardLink {
  id: number;
  link_name: string;
  link: string;
}

export interface ExportAcademyCard {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
  country: string;
  products: string;
  year: string;
  category: string;
  links: ExportAcademyCardLink[];
  images: ExportAcademyImage[];
}

export interface ExportAcademySection {
  id: number;
  title: string;
  description: string;
}

export interface ExportAcademyBanner {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface ExportAcademyFilters {
  products: AnalyticsFilter[];
  countries: AnalyticsFilter[];
  years: AnalyticsFilter[];
  categories: AnalyticsFilter[];
}

export interface MissionBanner {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface MissionDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string | null;
  telegram: string | null;
  facebook: string | null;
}

export interface MissionImage {
  id: number;
  image: string;
}

export interface MissionCard {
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
  images: MissionImage[];
  details: MissionDetail[];
}

export interface CertificationImage {
  id: number;
  image: string;
}

export interface Certification {
  id: number;
  title: string;
  description: string;
  pdf: string | null;
  whatsapp: string;
  telegram: string | null;
  facebook: string | null;
  images: CertificationImage[];
}

export interface CertificationBanner {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface TradingHouseBanner {
  id: number;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface SalesRepresentativeDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string;
  telegram: string;
  facebook: string;
}

export interface SalesRepresentative {
  id: number;
  title: string;
  description: string;
  date: string;
  images: [{ id: number; image: string }];
  detail: SalesRepresentativeDetail[];
}

export interface TradingHousesDetail {
  id: number;
  title: string;
  description: string;
  pdf: string;
  whatsapp: string;
  telegram: string;
  facebook: string;
}

export interface TradingHouses {
  id: number;
  title: string;
  description: string;
  date: string;
  images: [{ id: number; image: string }];
  detail: TradingHousesDetail[];
}

export interface ServiceCenterSection {
  id: number;
  title: string;
  description: string;
}

export interface ServiceCenterBanner {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface ServiceCenterProf {
  id: number;
  title: string;
  top_description: string;
  down_description: string;
  image: string;
}

export interface FinanceBanner {
  id: number;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface FinanceBlock {
  id: number;
  title: string;
  description: string;
  images: [
    {
      id: number;
      image: string;
    },
  ];
  files: [
    {
      id: number;
      title: string;
      data: string;
      pdf: string;
    },
  ];
}

export const mainApi = {
  getBanner: async (): Promise<BannerMain> => {
    const response = await $mainApi.get<BannerMain>('v1/main/banner/');
    return response.data;
  },

  getPathPages: async (): Promise<PathPage[]> => {
    const response = await $mainApi.get<PathPage[]>('v1/main/path-page/');
    return response.data;
  },

  getStatistics: async (): Promise<CompanyStatistic[]> => {
    const response = await $mainApi.get<CompanyStatistic[]>('v1/main/statistic/');
    return response.data;
  },

  getExportBenefits: async (): Promise<ExportBenefit[]> => {
    const response = await $mainApi.get<ExportBenefit[]>('v1/main/export-benefit/');
    return response.data;
  },

  getExportGuide: async (): Promise<ExportGuide[]> => {
    const response = await $mainApi.get<ExportGuide[]>('v1/main/export-guide/');
    return response.data;
  },

  getHeaderFooter: async (): Promise<HeaderFooter[]> => {
    const response = await $mainApi.get<HeaderFooter[]>('v1/main/header-footer/');
    return response.data;
  },

  getExhibitions: async (): Promise<Mission[]> => {
    const response = await $mainApi.get<{ results: Mission[] }>('v1/mission/mission_card/');
    return response.data.results;
  },

  getNews: async (): Promise<News[]> => {
    const response = await $mainApi.get<{ results: News[] }>('v1/news/news_card/');
    return response.data.results;
  },

  getAnalyticsProducts: async (): Promise<ProductAnalytics[]> => {
    const response = await $mainApi.get<{ results: ProductAnalytics[] }>(
      'v1/analytics/products_card/',
    );
    return response.data.results;
  },

  getAnalyticsProductDetail: async (id: number): Promise<ProductAnalytics> => {
    const response = await $mainApi.get<ProductAnalytics>(`v1/analytics/products_card/${id}/`);
    return response.data;
  },

  getAnalyticsProductsFiltered: async (filters: {
    product?: number;
    country?: number;
    year?: number;
    category?: number;
  }): Promise<ProductAnalytics[]> => {
    const params = new URLSearchParams();

    if (filters.product) params.append('product', filters.product.toString());
    if (filters.country) params.append('country', filters.country.toString());
    if (filters.year) params.append('year', filters.year.toString());
    if (filters.category) params.append('category', filters.category.toString());

    const response = await $mainApi.get<{ results: ProductAnalytics[] }>(
      `v1/analytics/products_card/?${params}`,
    );
    return response.data.results;
  },

  getAnalyticsBanner: async (): Promise<AnalyticsBanner> => {
    const response = await $mainApi.get<AnalyticsBanner>('v1/analytics/banner/');
    return response.data;
  },

  getAnalyticsFilters: async (): Promise<AnalyticsFilters> => {
    const response = await $mainApi.get<AnalyticsFilters>('v1/analytics/filters/');
    return response.data;
  },

  getExportAcademyCards: async (): Promise<ExportAcademyCard[]> => {
    const response = await $mainApi.get<{ results: ExportAcademyCard[] }>(
      'v1/export_academy/academy_card/',
    );
    return response.data.results;
  },

  getExportAcademyCardDetail: async (id: number): Promise<ExportAcademyCard> => {
    const response = await $mainApi.get<ExportAcademyCard>(`v1/export_academy/academy_card/${id}/`);
    return response.data;
  },

  getExportAcademySections: async (): Promise<ExportAcademySection[]> => {
    const response = await $mainApi.get<ExportAcademySection[]>(
      'v1/export_academy/academy_section/',
    );
    return response.data;
  },

  getExportAcademyBanner: async (): Promise<ExportAcademyBanner> => {
    const response = await $mainApi.get<ExportAcademyBanner>('v1/export_academy/banner/');
    return response.data;
  },

  getExportAcademyFilters: async (): Promise<ExportAcademyFilters> => {
    const response = await $mainApi.get<ExportAcademyFilters>('v1/export_academy/filters/');
    return response.data;
  },

  getExportAcademyCardsFiltered: async (filters: {
    product?: number;
    country?: number;
    year?: number;
    category?: number;
  }): Promise<ExportAcademyCard[]> => {
    const params = new URLSearchParams();

    if (filters.product) params.append('product', filters.product.toString());
    if (filters.country) params.append('country', filters.country.toString());
    if (filters.year) params.append('year', filters.year.toString());
    if (filters.category) params.append('category', filters.category.toString());

    const response = await $mainApi.get<{ results: ExportAcademyCard[] }>(
      `v1/export_academy/academy_card/?${params}`,
    );
    return response.data.results;
  },

  getCertificationBanner: async (): Promise<CertificationBanner> => {
    const response = await $mainApi.get<CertificationBanner>('v1/certification/banner/');
    return response.data;
  },

  getCertificationList: async (): Promise<Certification[]> => {
    const response = await $mainApi.get<Certification[]>('v1/certification/certification/');
    return response.data;
  },

  getMissionBanner: async (): Promise<MissionBanner> => {
    const response = await $mainApi.get<MissionBanner>('v1/mission/banner/');
    return response.data;
  },

  getMissionCards: async (): Promise<MissionCard[]> => {
    const response = await $mainApi.get<{ results: MissionCard[] }>('v1/mission/mission_card/');
    return response.data.results;
  },

  getMissionDetail: async (id: number): Promise<MissionCard> => {
    const response = await $mainApi.get<MissionCard>(`v1/mission/missions/${id}/`);
    return response.data;
  },

  getTradingHouseBanner: async (): Promise<TradingHouseBanner> => {
    const response = await $mainApi.get<TradingHouseBanner>('v1/trading_houses/banner/');
    return response.data;
  },

  getSalesRepresentative: async (): Promise<SalesRepresentative[]> => {
    const response = await $mainApi.get<{ results: SalesRepresentative[] }>(
      'v1/trading_houses/sales_representative/',
    );
    return response.data.results;
  },

  getSalesRepresentativeDetail: async (id: number): Promise<SalesRepresentativeDetail> => {
    const response = await $mainApi.get<SalesRepresentativeDetail>(
      `v1/trading_houses/sales_representative/${id}`,
    );
    return response.data;
  },

  getTradingHouses: async (): Promise<TradingHouses[]> => {
    const response = await $mainApi.get<TradingHouses[]>('v1/trading_houses/trading_houses/');
    return response.data;
  },

  getTradingHousesDetail: async (id: number): Promise<TradingHousesDetail> => {
    const response = await $mainApi.get<TradingHousesDetail>(
      `v1/trading_houses/trading_houses/${id}`,
    );
    return response.data;
  },

  getServiceCenterSection: async (): Promise<ServiceCenterSection[]> => {
    const response = await $mainApi.get<ServiceCenterSection[]>(`v1/services_center/section/`);
    return response.data;
  },

  getServiceCenterBanner: async (): Promise<ServiceCenterBanner[]> => {
    const response = await $mainApi.get<ServiceCenterBanner[]>(`v1/services_center/banner/`);
    return response.data;
  },

  getServiceCenterProf: async (): Promise<ServiceCenterProf[]> => {
    const response = await $mainApi.get<ServiceCenterProf[]>(
      `v1/services_center/professional_services/`,
    );
    return response.data;
  },

  getFinanceBanner: async (): Promise<FinanceBanner[]> => {
    const response = await $mainApi.get<FinanceBanner[]>(`v1/finance/banner/`);
    return response.data;
  },

  getFinanceBlock: async (): Promise<FinanceBlock[]> => {
    const response = await $mainApi.get<FinanceBlock[]>(`v1/finance/finance-block/`);
    return response.data;
  },
};
