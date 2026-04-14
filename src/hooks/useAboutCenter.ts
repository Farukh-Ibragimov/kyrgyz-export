import { useApi } from './useApi';
import { aboutCenterService } from '../services/api';
import type { 
  AboutCenterSection, 
  ManagementMember, 
  StructureItem, 
  PaginatedResponse 
} from '../types/api';

export function useAboutCenterBanner() {
  return useApi<any>({
    queryKey: ['about-center-banner'],
    queryFn: aboutCenterService.getBanner,
    staleTime: 60 * 60 * 1000, // 60 minutes for banner
  });
}

export function useAboutCenterSections() {
  return useApi<AboutCenterSection[]>({
    queryKey: ['about-center-sections'],
    queryFn: aboutCenterService.getSections,
    staleTime: 60 * 60 * 1000, // 60 minutes for sections
  });
}

export function useAboutCenterManagement() {
  return useApi<ManagementMember[]>({
    queryKey: ['about-center-management'],
    queryFn: aboutCenterService.getManagement,
    staleTime: 60 * 60 * 1000, // 60 minutes for management
  });
}

export function useAboutCenterStructure() {
  return useApi<PaginatedResponse<StructureItem>>({
    queryKey: ['about-center-structure'],
    queryFn: aboutCenterService.getStructure,
    staleTime: 60 * 60 * 1000, // 60 minutes for structure
  });
}

export function useAboutCenterStructureItem(id: number) {
  return useApi<StructureItem>({
    queryKey: ['about-center-structure', id.toString()],
    queryFn: () => aboutCenterService.getStructureById(id),
    enabled: !!id,
  });
}
