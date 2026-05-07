import { ultraFastApi } from './UltraFastApi';

class BatchApiService {
  async getCertificationBatchData() {
    try {
      const [bannerData, certificationsData] = await ultraFastApi.getMultiple([
        { endpoint: 'certification/banner/' },
        { endpoint: 'certification/certification/' },
      ]);
      
      return [bannerData, certificationsData];
    } catch (error) {
      console.error('Batch certification data fetch failed:', error);
      throw error;
    }
  }

  async getAnalyticsBatchData() {
    return ultraFastApi.getMultiple([
      { endpoint: 'analytics/banner/' },
      { endpoint: 'analytics/analytics/' },
    ]);
  }

  async getAcademyBatchData() {
    return ultraFastApi.getMultiple([
      { endpoint: 'export_academy/banner/' },
      { endpoint: 'export_academy/academy_card/' },
    ]);
  }

  async getServicesBatchData() {
    return ultraFastApi.getMultiple([
      { endpoint: 'services_center/banner/' },
      { endpoint: 'services_center/professional_services/' },
    ]);
  }
}

export const batchApiService = new BatchApiService();
