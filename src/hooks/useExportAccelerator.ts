import { useApi } from './useApi';
import { exportAcceleratorService } from '../services/api';

export function useExportAccelerator() {
  return useApi<any>({
    queryKey: ['export-accelerator'],
    queryFn: exportAcceleratorService.getSections,
  });
}

export function useExportAcceleratorBanner() {
  return useApi<any>({
    queryKey: ['export-accelerator-banner'],
    queryFn: exportAcceleratorService.getBanner,
  });
}

export function useExportAcceleratorLinks() {
  return useApi<any>({
    queryKey: ['export-accelerator-links'],
    queryFn: exportAcceleratorService.getLinks,
  });
}
