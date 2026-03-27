import { useApi } from './useApi';
import { mainService } from '../services/api';
import type { 
  MainBanner, 
  PathPage, 
  CompanyStatistic, 
  ExportBenefit, 
  ExportGuide, 
  HeaderFooter 
} from '../types/api';

export function useMainBanner() {
  return useApi<MainBanner>({
    queryKey: ['main-banner'],
    queryFn: mainService.getBanner,
  });
}

// Alias for backward compatibility
export const useBanner = useMainBanner;

export function usePathPages() {
  return useApi<PathPage[]>({
    queryKey: ['path-pages'],
    queryFn: mainService.getPathPages,
  });
}

export function useStatistics() {
  return useApi<CompanyStatistic[]>({
    queryKey: ['statistics'],
    queryFn: mainService.getStatistics,
  });
}

export function useExportBenefits() {
  return useApi<ExportBenefit[]>({
    queryKey: ['export-benefits'],
    queryFn: mainService.getExportBenefits,
  });
}

export function useExportGuide() {
  return useApi<ExportGuide[]>({
    queryKey: ['export-guide'],
    queryFn: mainService.getExportGuide,
  });
}

export function useHeaderFooter() {
  return useApi<HeaderFooter[]>({
    queryKey: ['header-footer'],
    queryFn: mainService.getHeaderFooter,
  });
}
