import { useApi } from './useApi';
import { stepsExportingService } from '../services/api';
import type { StepToExport, Review, Manual, Brief } from '../types/api';

export function useStepsExporting() {
  return useApi<StepToExport[]>({
    queryKey: ['steps-exporting'],
    queryFn: stepsExportingService.getSteps,
    staleTime: 60 * 60 * 1000, // 60 minutes for steps
  });
}

export function useStepsExportingBanner() {
  return useApi<any>({
    queryKey: ['steps-exporting-banner'],
    queryFn: stepsExportingService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useReviews() {
  return useApi<Review[]>({
    queryKey: ['reviews'],
    queryFn: stepsExportingService.getReviews,
    staleTime: 60 * 60 * 1000, // 60 minutes for reviews
  });
}

export function useManuals() {
  return useApi<Manual[]>({
    queryKey: ['manuals'],
    queryFn: stepsExportingService.getManuals,
    staleTime: 60 * 60 * 1000, // 60 minutes for manuals
  });
}

export function useBriefs() {
  return useApi<Brief[]>({
    queryKey: ['briefs'],
    queryFn: stepsExportingService.getBriefs,
  });
}
