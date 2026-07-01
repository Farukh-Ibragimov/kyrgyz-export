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
  SearchResult,
  SearchParams
} from '../../types/api';

const fetchAllPages = async <T>(
  path: string,
  params: Record<string, any> | undefined,
  getFn: (path: string, params?: Record<string, any>) => Promise<{ data: any }>,
): Promise<PaginatedResponse<T>> => {
  const response = await getFn(path, params);
  let data = response.data as PaginatedResponse<T>;
  const allResults = [...(data.results || [])];

  let nextUrl: string | null = (data as any).next;
  while (nextUrl) {
    const url = new URL(nextUrl);
    const nextPageParam = url.searchParams.get('page');

    const nextResponse = await getFn(path, {
      ...params,
      page: nextPageParam ? Number(nextPageParam) : undefined,
    });

    data = nextResponse.data as PaginatedResponse<T>;
    allResults.push(...(data.results || []));
    nextUrl = (data as any).next;
  }

  return {
    ...data,
    results: allResults,
    next: null,
    previous: null,
    count: allResults.length,
  } as PaginatedResponse<T>;
};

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

export const exportAcademyService = {
  getBanner: async () => {
    const response = await apiClient.get('export_academy/banner/');
    return response.data;
  },
  getAcademyCards: async (params?: { country?: string; product?: string; year?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<ExportAcademy>> => {
    return fetchAllPages<ExportAcademy>('export_academy/academy_card/', params, apiClient.get.bind(apiClient));
  },
  getAcademyCardById: async (id: number): Promise<ExportAcademy> => {
    const response = await apiClient.get(`export_academy/academy_card/${id}/`);
    return response.data as ExportAcademy;
  },
  getAcademySections: async (): Promise<unknown[]> => {
    const response = await apiClient.get('export_academy/academy_section/');
    return response.data as unknown[];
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

export const aboutCenterService = {
  getBanner: async (): Promise<unknown> => {
    const response = await apiClient.get('about_center/banner/');
    return response.data as unknown;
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
    return fetchAllPages<StructureItem>('about_center/structure/', params, apiClient.get.bind(apiClient));
  },
  getStructureById: async (id: number): Promise<StructureItem> => {
    const response = await apiClient.get(`about_center/structure/${id}/`);
    return response.data as StructureItem;
  },
};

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
    return fetchAllPages('trading_houses/sales_representative/', params, apiClient.get.bind(apiClient));
  },
  getSalesRepresentativeById: async (id: number) => {
    const response = await apiClient.get(`trading_houses/sales_representative/${id}/`);
    return response.data;
  },
};

export const certificationService = {
  getBanner: async (): Promise<unknown> => {
    const response = await apiClient.get('certification/banner/');
    return response.data as unknown;
  },
  getCertifications: async (): Promise<unknown[]> => {
    const response = await apiClient.get('certification/certification/');
    return response.data as unknown[];
  },
};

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

export const assistanceExportersService = {
  getBanner: async () => {
    const response = await apiClient.get('assistance_exporters/banner/');
    return response.data;
  },
  getAssistanceCards: async (params?: { page?: number; limit?: number }) => {
    return fetchAllPages('assistance_exporters/assistance_card/', params, apiClient.get.bind(apiClient));
  },
  getAssistanceCardById: async (id: number) => {
    const response = await apiClient.get(`assistance_exporters/assistance_card/${id}/`);
    return response.data;
  },
};

export const serviceProvidersService = {
  getBanner: async () => {
    const response = await apiClient.get('service_providers/banner/');
    return response.data;
  },
  getProviders: async (params?: { category?: string; page?: number; limit?: number }) => {
    return fetchAllPages('service_providers/service_providers/', params, apiClient.get.bind(apiClient));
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

const EMPTY_SEARCH_RESPONSE: PaginatedResponse<SearchResult> = {
  count: 0,
  total_pages: 0,
  next: null,
  previous: null,
  results: [],
};

interface SearchItemLookupParams {
  id: number;
  type?: string;
  model?: string;
}

export const searchService = {
  search: async (params?: SearchParams): Promise<PaginatedResponse<SearchResult>> => {
    const query = params?.q?.trim();

    if (!query) {
      return EMPTY_SEARCH_RESPONSE;
    }

    const response = await apiClient.get<PaginatedResponse<SearchResult>>('search/', {
      search: query,
      ...(params?.page ? { page: params.page } : {}),
      ...(params?.page_size ? { page_size: params.page_size } : {}),
      ...(params?.type ? { type: params.type } : {}),
    });

    return response.data;
  },
  getItem: async ({ id, type, model }: SearchItemLookupParams): Promise<SearchResult> => {
    if (!id || id < 1) {
      throw new Error('Invalid ID');
    }

    const searchQuery = type?.trim() || 'item';
    const response = await apiClient.get<PaginatedResponse<SearchResult>>('search/', {
      search: searchQuery,
    });

    const foundItem = response.data.results?.find((item) => {
      const idMatch = item.id === id;
      const modelMatch = model ? item._meta?.model === model : true;
      return idMatch && modelMatch;
    });

    if (!foundItem) {
      throw new Error('Item not found');
    }

    return foundItem;
  },
};