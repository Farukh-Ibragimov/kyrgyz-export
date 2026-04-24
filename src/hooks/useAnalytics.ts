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
  const formattedFilters = filters ? {
    country: filters.countries || undefined,
    product: filters.products || undefined,
    year: filters.years || undefined,
  } : undefined;
  
  // Remove undefined values
  const cleanFilters = formattedFilters ? Object.fromEntries(
    Object.entries(formattedFilters).filter(([_, value]) => value !== undefined && value !== '')
  ) : undefined;
  
  return useApi<PaginatedResponse<AnalyticsData>>({
    queryKey: ['analytics-filtered', JSON.stringify(cleanFilters)],
    queryFn: () => analyticsService.getAnalytics(cleanFilters),
    enabled: !!filters && Object.keys(filters).length > 0,
  });
}

export const useAnalyticsProductsFiltered = useAnalyticsFiltered;
