import { useApi } from './useApi';
import { missionService } from '../services/api';
import type { MissionData, PaginatedResponse } from '../types/api';

export function useMission() {
  return useApi<PaginatedResponse<MissionData>>({
    queryKey: ['mission'],
    queryFn: missionService.getMissions,
  });
}

export function useMissionCards() {
  return useApi<PaginatedResponse<MissionData>>({
    queryKey: ['mission-cards'],
    queryFn: missionService.getMissions,
  });
}

export function useMissionItem(id: number) {
  return useApi<MissionData>({
    queryKey: ['mission', id.toString()],
    queryFn: () => missionService.getMissionById(id),
    enabled: !!id,
  });
}

export const useMissionDetail = useMissionItem;

export function useMissionBanner() {
  return useApi<any>({
    queryKey: ['mission-banner'],
    queryFn: missionService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useMissionFilters() {
  return useApi<any>({
    queryKey: ['mission-filters'],
    queryFn: missionService.getFilters,
    staleTime: 60 * 60 * 1000, // 60 minutes for filters
  });
}

export function useExhibitions() {
  return useApi<MissionData[]>({
    queryKey: ['exhibitions'],
    queryFn: async () => {
      const response = await missionService.getMissions();
      return response.results;
    },
  });
}

export function useMissionFiltered(filters: any) {
  console.log('useMissionFiltered - received filters:', filters);
  
  const formattedFilters = filters ? {
    sector: filters.sectors || undefined,
    country: filters.countries || undefined,
    status: filters.statuses || undefined,
    month: filters.months || undefined,
  } : undefined;
  
  // Remove undefined values
  const cleanFilters = formattedFilters ? Object.fromEntries(
    Object.entries(formattedFilters).filter(([_, value]) => value !== undefined && value !== '')
  ) : undefined;
  
  console.log('useMissionFiltered - clean filters for API:', cleanFilters);
  
  return useApi<PaginatedResponse<MissionData>>({
    queryKey: ['mission-filtered', JSON.stringify(cleanFilters)],
    queryFn: () => {
      console.log('useMissionFiltered - calling API with filters:', cleanFilters);
      return missionService.getMissions(cleanFilters);
    },
    enabled: !!filters && Object.keys(filters).length > 0,
  });
}
