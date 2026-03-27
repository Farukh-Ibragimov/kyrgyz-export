import { useApi } from './useApi';
import { tradingHousesService } from '../services/api';
import type { TradingHouseSection } from '../types/api';

export function useTradingHouses() {
  return useApi<any[]>({
    queryKey: ['trading-houses'],
    queryFn: tradingHousesService.getTradingHouses,
  });
}

export function useTradingHouseBanner() {
  return useApi<any>({
    queryKey: ['trading-house-banner'],
    queryFn: tradingHousesService.getBanner,
  });
}

export function useSalesRepresentative() {
  return useApi<any[]>({
    queryKey: ['sales-representative'],
    queryFn: tradingHousesService.getSalesRepresentatives,
  });
}

export function useSalesRepresentativeItem(id: number) {
  return useApi<any>({
    queryKey: ['sales-representative', id.toString()],
    queryFn: () => tradingHousesService.getSalesRepresentativeById(id),
    enabled: !!id,
  });
}

export function useTradingHouseItem(id: number) {
  return useApi<any>({
    queryKey: ['trading-house', id.toString()],
    queryFn: () => tradingHousesService.getTradingHouseById(id),
    enabled: !!id,
  });
}
