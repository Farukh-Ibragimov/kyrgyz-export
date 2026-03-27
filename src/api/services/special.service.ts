import { apiClient } from '../index';

// REX
export const rexService = {
  getBanner: async () => {
    const response = await apiClient.get('rex/banner/');
    return response.data;
  },
  getGeneralInformation: async () => {
    const response = await apiClient.get('rex/general_information/');
    return response.data;
  },
  getVideoMaterials: async () => {
    const response = await apiClient.get('rex/video_materials/');
    return response.data;
  },
  getUsefulLinks: async () => {
    const response = await apiClient.get('rex/useful_links/');
    return response.data;
  },
};

// Export Caravan
export const exportCaravanService = {
  getBanner: async () => {
    const response = await apiClient.get('export_caravan/banner/');
    return response.data;
  },
  getCards: async (params?: { page?: number; limit?: number }) => {
    const response = await apiClient.get('export_caravan/card_export_caravan/', params);
    return response.data;
  },
  getCardById: async (id: number) => {
    const response = await apiClient.get(`export_caravan/card_export_caravan/${id}/`);
    return response.data;
  },
};
