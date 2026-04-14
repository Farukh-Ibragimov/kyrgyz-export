import { useApi } from './useApi';
import { exportAcademyService } from '../services/api';
import type { ExportAcademy, PaginatedResponse } from '../types/api';

export function useExportAcademy() {
  return useApi<PaginatedResponse<ExportAcademy>>({
    queryKey: ['export-academy'],
    queryFn: exportAcademyService.getAcademyCards,
  });
}

export const useExportAcademyCards = useExportAcademy;

export function useExportAcademyCourse(id: number) {
  return useApi<ExportAcademy>({
    queryKey: ['export-academy', id.toString()],
    queryFn: () => exportAcademyService.getAcademyCardById(id),
    enabled: !!id,
  });
}

export const useExportAcademyCardDetail = useExportAcademyCourse;

export function useExportAcademySection() {
  return useApi<any[]>({
    queryKey: ['export-academy-section'],
    queryFn: exportAcademyService.getAcademySections,
    staleTime: 60 * 60 * 1000, // 60 minutes for sections
  });
}

export const useExportAcademySections = useExportAcademySection;

export function useExportAcademyBanner() {
  return useApi<any>({
    queryKey: ['export-academy-banner'],
    queryFn: exportAcademyService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useExportAcademyFilters() {
  return useApi<any>({
    queryKey: ['export-academy-filters'],
    queryFn: exportAcademyService.getFilters,
    staleTime: 60 * 60 * 1000, // 60 minutes for filters
  });
}


export function useExportAcademyFiltered(filters: any) {
  return useApi<PaginatedResponse<ExportAcademy>>({
    queryKey: ['export-academy-filtered', JSON.stringify(filters)],
    queryFn: () => exportAcademyService.getAcademyCards(filters),
    enabled: !!filters,
  });
}

export const useExportAcademyCardsFiltered = useExportAcademyFiltered;
