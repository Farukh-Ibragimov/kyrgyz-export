import { useApi } from './useApi';
import { partnersService } from '../services/api';
import type { Partner, PaginatedResponse } from '../types/api';

export function usePartners() {
  return useApi<any>({
    queryKey: ['partners'],
    queryFn: partnersService.getPartners,
  });
}

export function usePartner(id: number) {
  return useApi<any>({
    queryKey: ['partners', id.toString()],
    queryFn: () => partnersService.getPartnerById(id),
    enabled: !!id,
  });
}

export function usePartnersBanner() {
  return useApi<any>({
    queryKey: ['partners-banner'],
    queryFn: partnersService.getBanner,
  });
}

export function usePartnersCountries() {
  return useApi<any>({
    queryKey: ['partners-countries'],
    queryFn: partnersService.getCountries,
  });
}
