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
  const formattedFilters = filters ? {
    country: filters.countries || undefined,
    product: filters.products || undefined,
    year: filters.years || undefined,
  } : undefined;
  
  // Remove undefined values
  const cleanFilters = formattedFilters ? Object.fromEntries(
    Object.entries(formattedFilters).filter(([_, value]) => value !== undefined && value !== '')
  ) : undefined;
  
  return useApi<PaginatedResponse<ExportAcademy>>({
    queryKey: ['export-academy-filtered', JSON.stringify(cleanFilters)],
    queryFn: () => exportAcademyService.getAcademyCards(cleanFilters),
    enabled: !!filters && Object.keys(filters).length > 0,
  });
}

export const useExportAcademyCardsFiltered = useExportAcademyFiltered;
