import { apiClient } from '../index';

export const newsService = {
  getBanner: async () => {
    const response = await apiClient.get('news/banner/');
    return response.data;
  },

  getNews: async (params?: { category?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('news/news_card/', params);
    return response.data;
  },

  getNewsById: async (id: number) => {
    const response = await apiClient.get(`news/news_card/${id}/`);
    return response.data;
  },

  getFilters: async () => {
    const response = await apiClient.get('news/filters/');
    return response.data;
  },
};
