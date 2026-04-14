import { useApi } from './useApi';
import { newsService } from '../services/api';
import type { NewsItem, PaginatedResponse } from '../types/api';

export function useNews() {
  return useApi<PaginatedResponse<NewsItem>>({
    queryKey: ['news'],
    queryFn: newsService.getNews,
    staleTime: 5 * 60 * 1000, // 5 minutes for news
  });
}

export function useNewsItem(id: number) {
  return useApi<NewsItem>({
    queryKey: ['news', id.toString()],
    queryFn: () => newsService.getNewsById(id),
    enabled: !!id,
    staleTime: 15 * 60 * 1000, // 15 minutes for news detail
  });
}

export function useNewsBanner() {
  return useApi<any>({
    queryKey: ['news-banner'],
    queryFn: newsService.getBanner,
    staleTime: 10 * 60 * 1000, // 10 minutes for banner
  });
}

export function useNewsFilters() {
  return useApi<any>({
    queryKey: ['news-filters'],
    queryFn: newsService.getFilters,
    staleTime: 30 * 60 * 1000, // 30 minutes for filters
  });
}
