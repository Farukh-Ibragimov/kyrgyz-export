import { useApi } from './useApi';
import { servicesCenterService } from '../services/api';

export function useServicesCenter() {
  return useApi<any[]>({
    queryKey: ['services-center'],
    queryFn: servicesCenterService.getSections,
  });
}

export function useServiceCenterBanner() {
  return useApi<any>({
    queryKey: ['service-center-banner'],
    queryFn: servicesCenterService.getBanner,
  });
}

export function useServiceCenterSection() {
  return useApi<any[]>({
    queryKey: ['service-center-section'],
    queryFn: servicesCenterService.getSections,
  });
}

export function useServiceCenterProf() {
  return useApi<any[]>({
    queryKey: ['service-center-prof'],
    queryFn: servicesCenterService.getProfessionalServices,
  });
}
