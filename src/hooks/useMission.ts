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

// Alias for backward compatibility
export const useMissionDetail = useMissionItem;

export function useMissionBanner() {
  return useApi<any>({
    queryKey: ['mission-banner'],
    queryFn: missionService.getBanner,
  });
}

export function useMissionFilters() {
  return useApi<any>({
    queryKey: ['mission-filters'],
    queryFn: missionService.getFilters,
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
