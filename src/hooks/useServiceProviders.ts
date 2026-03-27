import { useApi } from './useApi';
import { serviceProvidersService } from '@services';

export function useServiceProviders(params?: Record<string, any>) {
  return useApi<any>({
    queryKey: ['service-providers', JSON.stringify(params)],
    queryFn: () => serviceProvidersService.getProviders(params),
  });
}

export function useServiceProvider(id: number) {
  return useApi<any>({
    queryKey: ['service-provider', id.toString()],
    queryFn: () => serviceProvidersService.getProviderById(id),
    enabled: !!id,
  });
}

export function useServiceProviderBanner() {
  return useApi<any>({
    queryKey: ['service-provider-banner'],
    queryFn: serviceProvidersService.getBanner,
  });
}

export function useServiceProviderCategories() {
  return useApi<any[]>({
    queryKey: ['service-provider-categories'],
    queryFn: serviceProvidersService.getCategories,
  });
}

