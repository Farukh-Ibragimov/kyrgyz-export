import { useApi } from './useApi';
import { exportCaravanService } from '../services/api';

export function useExportCaravan() {
  return useApi<any[]>({
    queryKey: ['export-caravan'],
    queryFn: exportCaravanService.getCards as () => Promise<any[]>,
    staleTime: 60 * 60 * 1000, // 60 minutes for caravan cards
  });
}

export function useExportCaravanBanner() {
  return useApi<any>({
    queryKey: ['export-caravan-banner'],
    queryFn: exportCaravanService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useExportCaravanItem(id: number) {
  return useApi<any>({
    queryKey: ['export-caravan-item', id.toString()],
    queryFn: () => exportCaravanService.getCardById(id) as Promise<any>,
    enabled: !!id,
  });
}
