import { useApi } from './useApi';
import { certificationService } from '../services/api';

export function useCertification() {
  return useApi<any[]>({
    queryKey: ['certification'],
    queryFn: certificationService.getCertifications,
  });
}

export function useCertificationBanner() {
  return useApi<any>({
    queryKey: ['certification-banner'],
    queryFn: certificationService.getBanner,
  });
}

export const useCertificationList = useCertification;
