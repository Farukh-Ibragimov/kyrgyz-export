import { useApi } from './useApi';
import { certificationService } from '../services/api';
import { useQueryClient } from '@tanstack/react-query';

export function useCertificationData() {
  const queryClient = useQueryClient();
  
  return useApi({
    queryKey: ['certification-data-parallel'],
    queryFn: async () => {
      const [certifications, banner] = await Promise.all([
        certificationService.getCertifications(),
        certificationService.getBanner()
      ]);
      return { certifications, banner };
    },
    staleTime: 60 * 60 * 1000,
  });
}

export function useCertification() {
  return useApi<any[]>({
    queryKey: ['certification'],
    queryFn: certificationService.getCertifications,
    staleTime: 60 * 60 * 1000, 
  });
}

export function useCertificationBanner() {
  return useApi<any>({
    queryKey: ['certification-banner'],
    queryFn: certificationService.getBanner,
    staleTime: 60 * 60 * 1000,
  });
}

export const useCertificationList = useCertification;
