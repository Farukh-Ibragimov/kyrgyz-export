import { useApi } from './useApi';
import { analyticsService } from '../services/api';
import type { AnalyticsData, PaginatedResponse } from '../types/api';

export function useAnalytics() {
  return useApi<PaginatedResponse<AnalyticsData>>({
    queryKey: ['analytics'],
    queryFn: analyticsService.getAnalytics,
  });
}

// Alias for plural naming convention
export const useAnalyticsProducts = useAnalytics;

export function useAnalyticsItem(id: number) {
  return useApi<AnalyticsData>({
    queryKey: ['analytics', id.toString()],
    queryFn: () => analyticsService.getAnalyticsById(id),
    enabled: !!id,
  });
}

// Alias for backward compatibility
export const useAnalyticsProductDetail = useAnalyticsItem;

export function useAnalyticsBanner() {
  return useApi<any>({
    queryKey: ['analytics-banner'],
    queryFn: analyticsService.getBanner,
  });
}

export function useAnalyticsFilters() {
  return useApi<any>({
    queryKey: ['analytics-filters'],
    queryFn: analyticsService.getFilters,
  });
}

export function useAnalyticsFiltered(filters: any) {
  return useApi<PaginatedResponse<AnalyticsData>>({
    queryKey: ['analytics-filtered', JSON.stringify(filters)],
    queryFn: () => analyticsService.getAnalytics(filters),
    enabled: !!filters,
  });
}

// Alias for backward compatibility
export const useAnalyticsProductsFiltered = useAnalyticsFiltered;
