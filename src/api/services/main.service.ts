import { apiClient } from '../index';

export const mainService = {
  getBanner: async () => {
    const response = await apiClient.get('main/banner/');
    return response.data;
  },

  getPathPages: async () => {
    const response = await apiClient.get('main/path-page/');
    return response.data;
  },

  getStatistics: async () => {
    const response = await apiClient.get('main/statistic/');
    return response.data;
  },

  getExportBenefits: async () => {
    const response = await apiClient.get('main/export-benefit/');
    return response.data;
  },

  getExportGuide: async () => {
    const response = await apiClient.get('main/export-guide/');
    return response.data;
  },

  getHeaderFooter: async () => {
    const response = await apiClient.get('main/header-footer/');
    return response.data;
  },

  getMain: async () => {
    const response = await apiClient.get('main/banner/');
    return response.data;
  },
};
