import { useApi } from './useApi';
import { partnersService } from '../services/api';
import type { Partner, PaginatedResponse } from '../types/api';

interface UsePartnersReturn {
  data: any;
  isLoading: boolean;
  error: any;
  refetch: () => void;
}

export function usePartners(country?: string, page: number = 1, limit: number = 9): UsePartnersReturn {
  return useApi<any>({
    queryKey: ['partners', country, page, limit],
    queryFn: () => partnersService.getPartners({ country, page, limit }),
    staleTime: 60 * 60 * 1000, // 60 minutes for partners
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
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function usePartnersCountries() {
  return useApi<any>({
    queryKey: ['partners-countries'],
    queryFn: partnersService.getCountries,
    staleTime: 60 * 60 * 1000, // 60 minutes for countries
  });
}
