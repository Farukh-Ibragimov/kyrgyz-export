import { useApi } from './useApi';
import { exportAcceleratorService } from '../services/api';

export function useExportAccelerator() {
  return useApi<any>({
    queryKey: ['export-accelerator'],
    queryFn: exportAcceleratorService.getSections,
    staleTime: 60 * 60 * 1000, // 60 minutes for sections
  });
}

export function useExportAcceleratorBanner() {
  return useApi<any>({
    queryKey: ['export-accelerator-banner'],
    queryFn: exportAcceleratorService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useExportAcceleratorLinks() {
  return useApi<any>({
    queryKey: ['export-accelerator-links'],
    queryFn: exportAcceleratorService.getLinks,
    staleTime: 60 * 60 * 1000, // 60 minutes for links
  });
}
