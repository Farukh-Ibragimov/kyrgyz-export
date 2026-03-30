import { useApi } from './useApi';
import { statisticPageService } from '../api/services/extended.service';

export function useStatisticsBanner() {
  return useApi<any>({
    queryKey: ['statistics-banner'],
    queryFn: statisticPageService.getBanner,
  });
}

export function useStatistics() {
  return useApi<any>({
    queryKey: ['statistics-page'],
    queryFn: statisticPageService.getStatistics,
  });
}

export function useStatisticsLinks() {
  return useApi<any>({
    queryKey: ['statistics-links'],
    queryFn: statisticPageService.getLinks,
  });
}
