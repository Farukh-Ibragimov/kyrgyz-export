import { apiClient } from '../index';

export const newsService = {
  getBanner: async () => {
    const response = await apiClient.get('news/banner/');
    return response.data;
  },

  getNews: async (params?: { category?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('news/news_card/', params);
    let data = response.data;
    const allResults = [...(data.results || [])];

    let nextUrl: string | null = data.next;
    while (nextUrl) {
      const url = new URL(nextUrl);
      const nextPageParam = url.searchParams.get('page');

      const nextResponse = await apiClient.get('news/news_card/', {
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

  getNewsById: async (id: number) => {
    const response = await apiClient.get(`news/news_card/${id}/`);
    return response.data;
  },

  getFilters: async () => {
    const response = await apiClient.get('news/filters/');
    return response.data;
  },
};