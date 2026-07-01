import { apiClient } from '../index';
import type { AnalyticsData, PaginatedResponse } from '../../types/api';

export const analyticsService = {
  getBanner: async () => {
    const response = await apiClient.get('analytics/banner/');
    return response.data;
  },

  getAnalytics: async (params?: { country?: string; product?: string; year?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<AnalyticsData>> => {
    const response = await apiClient.get('analytics/products_card/', params);
    let data = response.data as PaginatedResponse<AnalyticsData>;
    const allResults = [...(data.results || [])];

    let nextUrl: string | null = (data as any).next;
    while (nextUrl) {
      const url = new URL(nextUrl);
      const nextPageParam = url.searchParams.get('page');

      const nextResponse = await apiClient.get('analytics/products_card/', {
        ...params,
        page: nextPageParam ? Number(nextPageParam) : undefined,
      });

      data = nextResponse.data as PaginatedResponse<AnalyticsData>;
      allResults.push(...(data.results || []));
      nextUrl = (data as any).next;
    }

    return {
      ...data,
      results: allResults,
      next: null,
      previous: null,
      count: allResults.length,
    } as PaginatedResponse<AnalyticsData>;
  },

  getAnalyticsById: async (id: number): Promise<AnalyticsData> => {
    const response = await apiClient.get(`analytics/products_card/${id}/`);
    return response.data as AnalyticsData;
  },

  getFilters: async () => {
    const response = await apiClient.get('analytics/filters/');
    return response.data;
  },
};