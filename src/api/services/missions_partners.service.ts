import { apiClient } from '../index';
import type { MissionData, PaginatedResponse } from '../../types/api';

export const missionService = {
  getBanner: async () => {
    const response = await apiClient.get('mission/banner/');
    return response.data;
  },

  getMissions: async (params?: { sector?: string; country?: string; status?: string; month?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<MissionData>> => {
    const response = await apiClient.get('mission/mission_card/', params);
    let data = response.data as PaginatedResponse<MissionData>;
    const allResults = [...(data.results || [])];

    let nextUrl: string | null = (data as any).next;
    while (nextUrl) {
      const url = new URL(nextUrl);
      const nextPageParam = url.searchParams.get('page');

      const nextResponse = await apiClient.get('mission/mission_card/', {
        ...params,
        page: nextPageParam ? Number(nextPageParam) : undefined,
      });

      data = nextResponse.data as PaginatedResponse<MissionData>;
      allResults.push(...(data.results || []));
      nextUrl = (data as any).next;
    }

    return {
      ...data,
      results: allResults,
      next: null,
      previous: null,
      count: allResults.length,
    } as PaginatedResponse<MissionData>;
  },

  getMissionsWithSector2: async (): Promise<PaginatedResponse<MissionData>> => {
    const response = await apiClient.get('mission/mission_card/', { sector: 'Сектор 2' });
    return response.data as PaginatedResponse<MissionData>;
  },

  getMissionById: async (id: number): Promise<MissionData> => {
    const response = await apiClient.get(`mission/missions/${id}/`);
    return response.data as MissionData;
  },

  getFilters: async (): Promise<any> => {
    const response = await apiClient.get('mission/filters/');
    return response.data;
  },
};

export const partnersService = {
  getBanner: async () => {
    const response = await apiClient.get('partners/banner/');
    return response.data;
  },

  getPartners: async (params?: { country?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('partners/partners/', params);
    let data = response.data;
    const allResults = [...(data.results || [])];

    let nextUrl: string | null = data.next;
    while (nextUrl) {
      const url = new URL(nextUrl);
      const nextPageParam = url.searchParams.get('page');

      const nextResponse = await apiClient.get('partners/partners/', {
        ...params,
        page: nextPageParam ? Number(nextPageParam) : undefined,
      });

      data = nextResponse.data;
      allResults.push(...(data.results || []));
      nextUrl = data.next;
    }

    return {
      ...data,
      results: allResults,
      next: null,
      previous: null,
      count: allResults.length,
    };
  },

  getPartnerById: async (id: number) => {
    const response = await apiClient.get(`partners/partners/${id}/`);
    return response.data;
  },

  getCountries: async () => {
    const response = await apiClient.get('partners/country/');
    return response.data;
  },
};