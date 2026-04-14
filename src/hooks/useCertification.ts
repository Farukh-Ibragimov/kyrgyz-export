import { useApi } from './useApi';
import { certificationService } from '../services/api';

export function useCertification() {
  return useApi<any[]>({
    queryKey: ['certification'],
    queryFn: certificationService.getCertifications,
    staleTime: 60 * 60 * 1000, // 60 minutes for certification data
  });
}

export function useCertificationBanner() {
  return useApi<any>({
    queryKey: ['certification-banner'],
    queryFn: certificationService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export const useCertificationList = useCertification;
