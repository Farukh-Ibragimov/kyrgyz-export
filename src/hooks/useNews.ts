import { useApi } from './useApi';
import { newsService } from '../services/api';
import type { NewsItem, PaginatedResponse } from '../types/api';

export function useNews() {
  return useApi<PaginatedResponse<NewsItem>>({
    queryKey: ['news'],
    queryFn: newsService.getNews,
  });
}

export function useNewsItem(id: number) {
  return useApi<NewsItem>({
    queryKey: ['news', id.toString()],
    queryFn: () => newsService.getNewsById(id),
    enabled: !!id,
  });
}

export function useNewsBanner() {
  return useApi<any>({
    queryKey: ['news-banner'],
    queryFn: newsService.getBanner,
  });
}

export function useNewsFilters() {
  return useApi<any>({
    queryKey: ['news-filters'],
    queryFn: newsService.getFilters,
  });
}
