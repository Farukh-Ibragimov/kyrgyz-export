import { useApi } from './useApi';
import { rexService } from '../services/api';
import type { RexGeneralInfo, RexVideoMaterial, RexUsefulLink } from '../types/api';

export function useRexGeneralInfo() {
  return useApi<RexGeneralInfo[]>({
    queryKey: ['rex-general-info'],
    queryFn: rexService.getGeneralInformation,
    staleTime: 60 * 60 * 1000, // 60 minutes for general info
  });
}

export function useRexVideos() {
  return useApi<any[]>({
    queryKey: ['rex-videos'],
    queryFn: rexService.getVideoMaterials,
    staleTime: 60 * 60 * 1000, // 60 minutes for videos
  });
}

export function useRexLinks() {
  return useApi<any[]>({
    queryKey: ['rex-links'],
    queryFn: rexService.getUsefulLinks,
    staleTime: 60 * 60 * 1000, // 60 minutes for links
  });
}

export function useRexBanner() {
  return useApi<any>({
    queryKey: ['rex-banner'],
    queryFn: rexService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export const useRex = useRexGeneralInfo;
