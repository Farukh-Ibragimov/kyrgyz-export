import { useApi } from './useApi';
import { rexService } from '../services/api';
import type { RexGeneralInfo, RexVideoMaterial, RexUsefulLink } from '../types/api';

export function useRexGeneralInfo() {
  return useApi<RexGeneralInfo[]>({
    queryKey: ['rex-general-info'],
    queryFn: rexService.getGeneralInformation,
  });
}

export function useRexVideos() {
  return useApi<any[]>({
    queryKey: ['rex-videos'],
    queryFn: rexService.getVideoMaterials,
  });
}

export function useRexLinks() {
  return useApi<any[]>({
    queryKey: ['rex-links'],
    queryFn: rexService.getUsefulLinks,
  });
}

export function useRexBanner() {
  return useApi<any>({
    queryKey: ['rex-banner'],
    queryFn: rexService.getBanner,
  });
}

// Aliases for compatibility
export const useRex = useRexGeneralInfo;
