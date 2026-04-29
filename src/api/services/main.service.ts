import { apiClient } from '../index';
import type { 
  MainBanner, 
  PathPage, 
  CompanyStatistic, 
  ExportBenefit, 
  ExportGuide, 
  HeaderFooter 
} from '../../types/api';

export const mainService = {
  getBanner: async (): Promise<MainBanner> => {
    const response = await apiClient.get<MainBanner>('main/banner/');
    return response.data;
  },

  getPathPages: async (): Promise<PathPage[]> => {
    const response = await apiClient.get<PathPage[]>('main/path-page/');
    return response.data;
  },

  getStatistics: async (): Promise<CompanyStatistic[]> => {
    const response = await apiClient.get<CompanyStatistic[]>('main/statistic/');
    return response.data;
  },

  getExportBenefits: async (): Promise<ExportBenefit[]> => {
    const response = await apiClient.get<ExportBenefit[]>('main/export-benefit/');
    return response.data;
  },

  getExportGuide: async (): Promise<ExportGuide[]> => {
    const response = await apiClient.get<ExportGuide[]>('main/export-guide/');
    return response.data;
  },

  getHeaderFooter: async (): Promise<HeaderFooter[]> => {
    const response = await apiClient.get<HeaderFooter[]>('main/header-footer/');
    return response.data;
  },

  getMain: async (): Promise<MainBanner> => {
    const response = await apiClient.get<MainBanner>('main/banner/');
    return response.data;
  },
};
