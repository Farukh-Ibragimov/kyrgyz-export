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
    staleTime: 30 * 60 * 1000, // 30 minutes for banner content
  });
}

export const useBanner = useMainBanner;

export function usePathPages() {
  return useApi<PathPage[]>({
    queryKey: ['path-pages'],
    queryFn: mainService.getPathPages,
    staleTime: 60 * 60 * 1000, // 60 minutes for navigation paths
  });
}

export function useStatistics() {
  return useApi<CompanyStatistic[]>({
    queryKey: ['statistics'],
    queryFn: mainService.getStatistics,
    staleTime: 30 * 60 * 1000, // 30 minutes for statistics
  });
}

export function useExportBenefits() {
  return useApi<ExportBenefit[]>({
    queryKey: ['export-benefits'],
    queryFn: mainService.getExportBenefits,
    staleTime: 60 * 60 * 1000, // 60 minutes for benefits
  });
}

export function useExportGuide() {
  return useApi<ExportGuide[]>({
    queryKey: ['export-guide'],
    queryFn: mainService.getExportGuide,
    staleTime: 60 * 60 * 1000, // 60 minutes for guides
  });
}

export function useHeaderFooter() {
  return useApi<HeaderFooter[]>({
    queryKey: ['header-footer'],
    queryFn: mainService.getHeaderFooter,
    staleTime: 60 * 60 * 1000, // 60 minutes for header/footer
  });
}
