import { apiClient } from '../index';
import type { 
  AboutCenterSection, 
  ManagementMember, 
  StructureItem, 
  PaginatedResponse,
  ExportAcademy,
  StepToExport,
  Review,
  Manual,
  Brief,
  SearchResult
} from '../../types/api';

// Finance
export const financeService = {
  getBanner: async () => {
    const response = await apiClient.get('finance/banner/');
    return response.data;
  },
  getFinance: async () => {
    const response = await apiClient.get('finance/finance-block/');
    return response.data;
  },
  getFinanceBanner: async () => {
    const response = await apiClient.get('finance/banner/');
    return response.data;
  },
};

// Statistic page (separate from main/statistic)
export const statisticPageService = {
  getBanner: async () => {
    const response = await apiClient.get('statistic/banner/');
    return response.data;
  },
  getStatistics: async () => {
    const response = await apiClient.get('statistic/statistics/');
    return response.data;
  },
  getLinks: async () => {
    const response = await apiClient.get('statistic/links/');
    return response.data;
  },
};

// Export Academy
export const exportAcademyService = {
  getBanner: async () => {
    const response = await apiClient.get('export_academy/banner/');
    return response.data;
  },
  getAcademyCards: async (params?: { country?: string; product?: string; year?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<ExportAcademy>> => {
    const response = await apiClient.get('export_academy/academy_card/', params);
    return response.data as PaginatedResponse<ExportAcademy>;
  },
  getAcademyCardById: async (id: number): Promise<ExportAcademy> => {
    const response = await apiClient.get(`export_academy/academy_card/${id}/`);
    return response.data as ExportAcademy;
  },
  getAcademySections: async (): Promise<any[]> => {
    const response = await apiClient.get('export_academy/academy_section/');
    return response.data as any[];
  },
  getFilters: async () => {
    const response = await apiClient.get('export_academy/filters/');
    return response.data;
  },
  getCategories: async () => {
    const response = await apiClient.get('analytics/filters/');
    return response.data;
  },
};

  
// Services Center (One-Stop-Shop)
export const servicesCenterService = {
  getBanner: async () => {
    const response = await apiClient.get('services_center/banner/');
    return response.data;
  },
  getProfessionalServices: async () => {
    const response = await apiClient.get('services_center/professional_services/');
    return response.data;
  },
  getSections: async () => {
    const response = await apiClient.get('services_center/section/');
    return response.data;
  },
};

// About Center
export const aboutCenterService = {
  getBanner: async (): Promise<any> => {
    const response = await apiClient.get('about_center/banner/');
    return response.data as any;
  },
  getSections: async (): Promise<AboutCenterSection[]> => {
    const response = await apiClient.get('about_center/sections/');
    return response.data as AboutCenterSection[];
  },
  getManagement: async (): Promise<ManagementMember[]> => {
    const response = await apiClient.get('about_center/management/');
    return response.data as ManagementMember[];
  },
  getStructure: async (params?: { page?: number; limit?: number }): Promise<PaginatedResponse<StructureItem>> => {
    const response = await apiClient.get('about_center/structure/', params);
    return response.data as PaginatedResponse<StructureItem>;
  },
  getStructureById: async (id: number): Promise<StructureItem> => {
    const response = await apiClient.get(`about_center/structure/${id}/`);
    return response.data as StructureItem;
  },
};

// Steps Exporting
export const stepsExportingService = {
  getBanner: async () => {
    const response = await apiClient.get('steps_exporting/banner/');
    return response.data;
  },
  getSteps: async (): Promise<StepToExport[]> => {
    const response = await apiClient.get('steps_exporting/steps-exporting/');
    return response.data as StepToExport[];
  },
  getBriefs: async (): Promise<Brief[]> => {
    const response = await apiClient.get('steps_exporting/briefs/');
    return response.data as Brief[];
  },
  getManuals: async (): Promise<Manual[]> => {
    const response = await apiClient.get('steps_exporting/manuals/');
    return response.data as Manual[];
  },
  getReviews: async (): Promise<Review[]> => {
    const response = await apiClient.get('steps_exporting/reviews/');
    return response.data as Review[];
  },
};

// Trading Houses
export const tradingHousesService = {
  getBanner: async () => {
    const response = await apiClient.get('trading_houses/banner/');
    return response.data;
  },
  getTradingHouses: async () => {
    const response = await apiClient.get('trading_houses/trading_houses/');
    return response.data;
  },
  getTradingHouseById: async (id: number) => {
    const response = await apiClient.get(`trading_houses/trading_houses/${id}/`);
    return response.data;
  },
  getSalesRepresentatives: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('trading_houses/sales_representative/', params);
    return response.data;
  },
  getSalesRepresentativeById: async (id: number) => {
    const response = await apiClient.get(`trading_houses/sales_representative/${id}/`);
    return response.data;
  },
};

// Certification
export const certificationService = {
  getBanner: async (): Promise<any> => {
    const response = await apiClient.get('certification/banner/');
    return response.data as any;
  },
  getCertifications: async (): Promise<any[]> => {
    const response = await apiClient.get('certification/certification/');
    return response.data as any[];
  },
};

// Export Accelerator
export const exportAcceleratorService = {
  getBanner: async () => {
    const response = await apiClient.get('export_accelerator/banner/');
    return response.data;
  },
  getSections: async () => {
    const response = await apiClient.get('export_accelerator/section/');
    return response.data;
  },
  getLinks: async () => {
    const response = await apiClient.get('export_accelerator/links/');
    return response.data;
  },
};

// Assistance Exporters
export const assistanceExportersService = {
  getBanner: async () => {
    const response = await apiClient.get('assistance_exporters/banner/');
    return response.data;
  },
  getAssistanceCards: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('assistance_exporters/assistance_card/', params);
    return response.data;
  },
  getAssistanceCardById: async (id: number) => {
    const response = await apiClient.get(`assistance_exporters/assistance_card/${id}/`);
    return response.data;
  },
};

// Service Providers
export const serviceProvidersService = {
  getBanner: async () => {
    const response = await apiClient.get('service_providers/banner/');
    return response.data;
  },
  getProviders: async (params?: { category?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('service_providers/service_providers/', params);
    return response.data;
  },
  getProviderById: async (id: number) => {
    const response = await apiClient.get(`service_providers/service_providers/${id}/`);
    return response.data;
  },
  getCategories: async () => {
    const response = await apiClient.get('service_providers/category/');
    return response.data;
  },
};

// Search
export const searchService = {
  search: async (params?: { q?: string; page?: number; page_size?: number; type?: string }): Promise<PaginatedResponse<SearchResult>> => {
    // Send search parameter if query exists
    if (!params?.q) {
      // Return empty result for empty queries
      return {
        count: 0,
        total_pages: 0,
        next: null,
        previous: null,
        results: []
      };
    }
    
    const searchParams = { search: params.q };
    const response = await apiClient.get('search/', searchParams);
    return response.data as PaginatedResponse<SearchResult>;
  },
};
