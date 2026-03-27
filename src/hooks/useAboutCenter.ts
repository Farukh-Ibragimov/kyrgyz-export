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
  });
}

export function useAboutCenterSections() {
  return useApi<AboutCenterSection[]>({
    queryKey: ['about-center-sections'],
    queryFn: aboutCenterService.getSections,
  });
}

export function useAboutCenterManagement() {
  return useApi<ManagementMember[]>({
    queryKey: ['about-center-management'],
    queryFn: aboutCenterService.getManagement,
  });
}

export function useAboutCenterStructure() {
  return useApi<PaginatedResponse<StructureItem>>({
    queryKey: ['about-center-structure'],
    queryFn: aboutCenterService.getStructure,
  });
}

export function useAboutCenterStructureItem(id: number) {
  return useApi<StructureItem>({
    queryKey: ['about-center-structure', id.toString()],
    queryFn: () => aboutCenterService.getStructureById(id),
    enabled: !!id,
  });
}
