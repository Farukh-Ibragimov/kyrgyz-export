import { useApi } from './useApi';
import { assistanceExportersService } from '../api/services/extended.service';

export function useAssistanceExporters() {
  return useApi<any>({
    queryKey: ['assistance-exporters'],
    queryFn: assistanceExportersService.getAssistanceCards,
  });
}

export function useAssistanceExportersBanner() {
  return useApi<any>({
    queryKey: ['assistance-exporters-banner'],
    queryFn: assistanceExportersService.getBanner,
  });
}

export function useAssistanceCardById(id: number) {
  return useApi<any>({
    queryKey: ['assistance-card', id.toString()],
    queryFn: () => assistanceExportersService.getAssistanceCardById(id),
    enabled: !!id,
  });
}
