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
    staleTime: 60 * 60 * 1000, // 60 minutes for banner content
    gcTime: 2 * 60 * 60 * 1000, // 2 hours garbage collection
    retry: 2, // More retries for critical banner
  });
}

export const useBanner = useMainBanner;

export function usePathPages() {
  return useApi<PathPage[]>({
    queryKey: ['path-pages'],
    queryFn: mainService.getPathPages,
    staleTime: 4 * 60 * 60 * 1000, // 4 hours for navigation paths
    gcTime: 8 * 60 * 60 * 1000, // 8 hours garbage collection
  });
}

export function useStatistics() {
  return useApi<CompanyStatistic[]>({
    queryKey: ['statistics'],
    queryFn: mainService.getStatistics,
    staleTime: 45 * 60 * 1000, // 45 minutes for statistics
    gcTime: 90 * 60 * 1000, // 90 minutes garbage collection
  });
}

export function useExportBenefits() {
  return useApi<ExportBenefit[]>({
    queryKey: ['export-benefits'],
    queryFn: mainService.getExportBenefits,
    staleTime: 2 * 60 * 60 * 1000, // 2 hours for benefits
    gcTime: 4 * 60 * 60 * 1000, // 4 hours garbage collection
  });
}

export function useExportGuide() {
  return useApi<ExportGuide[]>({
    queryKey: ['export-guide'],
    queryFn: mainService.getExportGuide,
    staleTime: 3 * 60 * 60 * 1000, // 3 hours for guides
    gcTime: 6 * 60 * 60 * 1000, // 6 hours garbage collection
  });
}

export function useHeaderFooter() {
  return useApi<HeaderFooter[]>({
    queryKey: ['header-footer'],
    queryFn: mainService.getHeaderFooter,
    staleTime: 4 * 60 * 60 * 1000, // 4 hours for header/footer
    gcTime: 8 * 60 * 60 * 1000, // 8 hours garbage collection
  });
}
