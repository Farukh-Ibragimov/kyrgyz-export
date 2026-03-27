import { useApi } from './useApi';
import { stepsExportingService } from '../services/api';
import type { StepToExport, Review, Manual, Brief } from '../types/api';

export function useStepsExporting() {
  return useApi<StepToExport[]>({
    queryKey: ['steps-exporting'],
    queryFn: stepsExportingService.getSteps,
  });
}

export function useStepsExportingBanner() {
  return useApi<any>({
    queryKey: ['steps-exporting-banner'],
    queryFn: stepsExportingService.getBanner,
  });
}

export function useReviews() {
  return useApi<Review[]>({
    queryKey: ['reviews'],
    queryFn: stepsExportingService.getReviews,
  });
}

export function useManuals() {
  return useApi<Manual[]>({
    queryKey: ['manuals'],
    queryFn: stepsExportingService.getManuals,
  });
}

export function useBriefs() {
  return useApi<Brief[]>({
    queryKey: ['briefs'],
    queryFn: stepsExportingService.getBriefs,
  });
}
