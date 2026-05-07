import { ultraFastApi } from '../api/UltraFastApi';

class UltraFastCertificationService {
  private endpoints = {
    banner: 'certification/banner/',
    certifications: 'certification/certification/',
  };

  async getAllCertificationData() {
    return ultraFastApi.getMultiple([
      { endpoint: this.endpoints.banner },
      { endpoint: this.endpoints.certifications },
    ]);
  }

  async getBanner() {
    return ultraFastApi.get(this.endpoints.banner);
  }

  async getCertifications() {
    return ultraFastApi.get(this.endpoints.certifications);
  }

  prefetchAll() {
    ultraFastApi.prefetchCritical([
      this.endpoints.banner,
      this.endpoints.certifications,
    ]);
  }

  schedulePrefetch() {
    this.endpoints.banner && ultraFastApi.schedulePrefetch(this.endpoints.banner);
    this.endpoints.certifications && ultraFastApi.schedulePrefetch(this.endpoints.certifications);
  }
}

export const ultraFastCertificationService = new UltraFastCertificationService();
