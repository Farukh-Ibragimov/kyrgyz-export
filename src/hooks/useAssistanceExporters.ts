import { useApi } from './useApi';
import { assistanceExportersService } from '../api/services/extended.service';

export function useAssistanceExporters() {
  return useApi<any>({
    queryKey: ['assistance-exporters'],
    queryFn: assistanceExportersService.getAssistanceCards,
    staleTime: 60 * 60 * 1000, // 60 minutes for assistance cards
  });
}

export function useAssistanceExportersBanner() {
  return useApi<any>({
    queryKey: ['assistance-exporters-banner'],
    queryFn: assistanceExportersService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useAssistanceCardById(id: number) {
  return useApi<any>({
    queryKey: ['assistance-card', id.toString()],
    queryFn: () => assistanceExportersService.getAssistanceCardById(id),
    enabled: !!id,
  });
}
