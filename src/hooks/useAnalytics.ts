import { useApi } from './useApi';
import { analyticsService } from '../services/api';
import type { AnalyticsData, PaginatedResponse } from '../types/api';

export function useAnalytics() {
  return useApi<PaginatedResponse<AnalyticsData>>({
    queryKey: ['analytics'],
    queryFn: analyticsService.getAnalytics,
  });
}

export const useAnalyticsProducts = useAnalytics;

export function useAnalyticsItem(id: number) {
  return useApi<AnalyticsData>({
    queryKey: ['analytics', id.toString()],
    queryFn: () => analyticsService.getAnalyticsById(id),
    enabled: !!id,
  });
}

export const useAnalyticsProductDetail = useAnalyticsItem;

export function useAnalyticsBanner() {
  return useApi<any>({
    queryKey: ['analytics-banner'],
    queryFn: analyticsService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useAnalyticsFilters() {
  return useApi<any>({
    queryKey: ['analytics-filters'],
    queryFn: analyticsService.getFilters,
    staleTime: 60 * 60 * 1000, // 60 minutes for filters
  });
}

export function useAnalyticsFiltered(filters: any) {
  return useApi<PaginatedResponse<AnalyticsData>>({
    queryKey: ['analytics-filtered', JSON.stringify(filters)],
    queryFn: () => analyticsService.getAnalytics(filters),
    enabled: !!filters,
  });
}

export const useAnalyticsProductsFiltered = useAnalyticsFiltered;
