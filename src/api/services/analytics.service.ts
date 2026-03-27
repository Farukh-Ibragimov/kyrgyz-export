import { apiClient } from '../index';
import type { AnalyticsData, PaginatedResponse } from '../../types/api';

export const analyticsService = {
  getBanner: async () => {
    const response = await apiClient.get('analytics/banner/');
    return response.data;
  },

  getAnalytics: async (params?: { country?: string; product?: string; year?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<AnalyticsData>> => {
    const response = await apiClient.get('analytics/products_card/', params);
    return response.data as PaginatedResponse<AnalyticsData>;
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
