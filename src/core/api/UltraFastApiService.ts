import { ultraFastApi } from './UltraFastApi';

class UltraFastApiService {
  async getCertificationPageData() {
    return ultraFastApi.getMultiple([
      { endpoint: 'certification/banner/' },
      { endpoint: 'certification/certification/' },
    ]);
  }

  async getData(endpoint: string, ttl: number = 10 * 60 * 1000) {
    return ultraFastApi.get(endpoint);
  }

  async prefetchAllPages() {
    const criticalEndpoints = [
      'certification/banner/',
      'certification/certification/',
      'analytics/banner/',
      'analytics/analytics/',
      'export_academy/banner/',
      'export_academy/academy_card/',
      'about_center/banner/',
      'services_center/banner/',
      'steps_exporting/banner/',
      'trading_houses/banner/',
    ];

    await ultraFastApi.prefetchCritical(criticalEndpoints);
  }

  prefetchPage(page: string) {
    const pageEndpoints: Record<string, string[]> = {
      certification: ['certification/banner/', 'certification/certification/'],
      analytics: ['analytics/banner/', 'analytics/analytics/'],
      academy: ['export_academy/banner/', 'export_academy/academy_card/'],
      about: ['about_center/banner/', 'about_center/sections/'],
      services: ['services_center/banner/', 'services_center/professional_services/'],
      steps: ['steps_exporting/banner/', 'steps_exporting/steps-exporting/'],
      trading: ['trading_houses/banner/', 'trading_houses/trading_houses/'],
    };

    const endpoints = pageEndpoints[page];
    if (endpoints) {
      ultraFastApi.prefetchCritical(endpoints);
    }
  }
}

export const ultraFastApiService = new UltraFastApiService();
