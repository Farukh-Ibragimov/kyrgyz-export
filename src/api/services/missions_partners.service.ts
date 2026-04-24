import { apiClient } from '../index';
import type { MissionData, PaginatedResponse } from '../../types/api';

export const missionService = {
  getBanner: async () => {
    const response = await apiClient.get('mission/banner/');
    return response.data;
  },

  getMissions: async (params?: { sector?: string; country?: string; status?: string; month?: string; category?: string; page?: number; limit?: number }): Promise<PaginatedResponse<MissionData>> => {
    console.log('missionService.getMissions called with params:', params);
    const response = await apiClient.get('mission/mission_card/', params);
    console.log('missionService.getMissions response:', response.data);
    return response.data as PaginatedResponse<MissionData>;
  },

  // Тестовый метод для проверки фильтрации
  getMissionsWithSector2: async (): Promise<PaginatedResponse<MissionData>> => {
    console.log('Testing API with sector=Сектор 2');
    const response = await apiClient.get('mission/mission_card/', { sector: 'Сектор 2' });
    console.log('API response with sector filter:', response.data);
    return response.data as PaginatedResponse<MissionData>;
  },

  getMissionById: async (id: number): Promise<MissionData> => {
    const response = await apiClient.get(`mission/missions/${id}/`);
    return response.data as MissionData;
  },

  getFilters: async (): Promise<any> => {
    const response = await apiClient.get('mission/filters/');
    return response.data;
  },
};

export const partnersService = {
  getBanner: async () => {
    const response = await apiClient.get('partners/banner/');
    return response.data;
  },

  getPartners: async (params?: { country?: string; page?: number; limit?: number }) => {
    const response = await apiClient.get('partners/partners/', params);
    return response.data;
  },

  getPartnerById: async (id: number) => {
    const response = await apiClient.get(`partners/partners/${id}/`);
    return response.data;
  },

  getCountries: async () => {
    const response = await apiClient.get('partners/country/');
    return response.data;
  },
};
