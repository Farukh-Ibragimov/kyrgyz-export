export const queryKeys = {
  // Main
  main: {
    all: ['main'] as const,
    banner: () => [...queryKeys.main.all, 'banner'],
    pathPages: () => [...queryKeys.main.all, 'path-pages'],
    statistics: () => [...queryKeys.main.all, 'statistics'],
    exportBenefits: () => [...queryKeys.main.all, 'export-benefits'],
    exportGuide: () => [...queryKeys.main.all, 'export-guide'],
    headerFooter: () => [...queryKeys.main.all, 'header-footer'],
  },
  
  // News
  news: {
    all: ['news'] as const,
    list: () => [...queryKeys.news.all, 'list'],
    detail: (id: number) => [...queryKeys.news.all, 'detail', id],
    banner: () => [...queryKeys.news.all, 'banner'],
    filters: () => [...queryKeys.news.all, 'filters'],
  },
  
  // Finance
  finance: {
    all: ['finance'] as const,
    list: () => [...queryKeys.finance.all, 'list'],
    banner: () => [...queryKeys.finance.all, 'banner'],
    block: () => [...queryKeys.finance.all, 'block'],
  },
  
  // Trading Houses
  tradingHouses: {
    all: ['trading-houses'] as const,
    list: () => [...queryKeys.tradingHouses.all, 'list'] as const,
    detail: (id: number) => [...queryKeys.tradingHouses.all, 'detail', id] as const,
    banner: () => [...queryKeys.tradingHouses.all, 'banner'] as const,
    salesRepresentatives: (params?: { page?: number; limit?: number }) => 
      [...queryKeys.tradingHouses.all, 'sales-representatives', params] as const,
    salesRepresentativeDetail: (id: number) => 
      [...queryKeys.tradingHouses.all, 'sales-representative', id] as const,
  },
  
  // Export Academy
  exportAcademy: {
    all: ['export-academy'] as const,
    banner: () => [...queryKeys.exportAcademy.all, 'banner'] as const,
    cards: (params?: { country?: string; product?: string; year?: string; category?: string; page?: number; limit?: number }) => 
      [...queryKeys.exportAcademy.all, 'cards', params] as const,
    detail: (id: number) => [...queryKeys.exportAcademy.all, 'detail', id] as const,
    sections: () => [...queryKeys.exportAcademy.all, 'sections'] as const,
    filters: () => [...queryKeys.exportAcademy.all, 'filters'] as const,
    categories: () => [...queryKeys.exportAcademy.all, 'categories'] as const,
  },
  
  // Services Center
  servicesCenter: {
    all: ['services-center'] as const,
    banner: () => [...queryKeys.servicesCenter.all, 'banner'] as const,
    professionalServices: () => [...queryKeys.servicesCenter.all, 'professional-services'] as const,
    sections: () => [...queryKeys.servicesCenter.all, 'sections'] as const,
    prof: () => [...queryKeys.servicesCenter.all, 'prof'] as const,
  },
  
  // About Center
  aboutCenter: {
    all: ['about-center'] as const,
    banner: () => [...queryKeys.aboutCenter.all, 'banner'] as const,
    sections: () => [...queryKeys.aboutCenter.all, 'sections'] as const,
    management: () => [...queryKeys.aboutCenter.all, 'management'] as const,
    structure: (params?: { page?: number; limit?: number }) => 
      [...queryKeys.aboutCenter.all, 'structure', params] as const,
    structureDetail: (id: number) => [...queryKeys.aboutCenter.all, 'structure', id] as const,
  },
  
  // Steps Exporting
  stepsExporting: {
    all: ['steps-exporting'] as const,
    banner: () => [...queryKeys.stepsExporting.all, 'banner'] as const,
    steps: () => [...queryKeys.stepsExporting.all, 'steps'] as const,
    briefs: () => [...queryKeys.stepsExporting.all, 'briefs'] as const,
    manuals: () => [...queryKeys.stepsExporting.all, 'manuals'] as const,
    reviews: () => [...queryKeys.stepsExporting.all, 'reviews'] as const,
  },
  
  // Certification
  certification: {
    all: ['certification'] as const,
    banner: () => [...queryKeys.certification.all, 'banner'] as const,
    list: () => [...queryKeys.certification.all, 'list'] as const,
  },
  
  // Export Accelerator
  exportAccelerator: {
    all: ['export-accelerator'] as const,
    banner: () => [...queryKeys.exportAccelerator.all, 'banner'] as const,
    sections: () => [...queryKeys.exportAccelerator.all, 'sections'] as const,
    links: () => [...queryKeys.exportAccelerator.all, 'links'] as const,
  },
  
  // Assistance Exporters
  assistanceExporters: {
    all: ['assistance-exporters'] as const,
    banner: () => [...queryKeys.assistanceExporters.all, 'banner'] as const,
    cards: (params?: { page?: number; limit?: number }) => 
      [...queryKeys.assistanceExporters.all, 'cards', params] as const,
    detail: (id: number) => [...queryKeys.assistanceExporters.all, 'detail', id] as const,
  },
  
  // Service Providers
  serviceProviders: {
    all: ['service-providers'] as const,
    banner: () => [...queryKeys.serviceProviders.all, 'banner'] as const,
    providers: (params?: { category?: string; page?: number; limit?: number }) => 
      [...queryKeys.serviceProviders.all, 'providers', params] as const,
    detail: (id: number) => [...queryKeys.serviceProviders.all, 'detail', id] as const,
    categories: () => [...queryKeys.serviceProviders.all, 'categories'] as const,
  },
  
  // Search
  search: {
    all: ['search'] as const,
    results: (params?: { q?: string; page?: number; page_size?: number; type?: string }) => 
      [...queryKeys.search.all, 'results', params],
    item: (id: number, type?: string) => [...queryKeys.search.all, 'item', id, type],
  },
  
  // Analytics
  analytics: {
    all: ['analytics'] as const,
    data: (params?: any) => [...queryKeys.analytics.all, 'data', params] as const,
    filters: () => [...queryKeys.analytics.all, 'filters'] as const,
  },
  
  // Missions & Partners
  missionsPartners: {
    all: ['missions-partners'] as const,
    missions: () => [...queryKeys.missionsPartners.all, 'missions'] as const,
    partners: () => [...queryKeys.missionsPartners.all, 'partners'] as const,
    missionDetail: (id: number) => [...queryKeys.missionsPartners.all, 'mission', id] as const,
    partnerDetail: (id: number) => [...queryKeys.missionsPartners.all, 'partner', id] as const,
  },
  
  // Statistics Page
  statisticsPage: {
    all: ['statistics-page'] as const,
    banner: () => [...queryKeys.statisticsPage.all, 'banner'] as const,
    statistics: () => [...queryKeys.statisticsPage.all, 'statistics'] as const,
    links: () => [...queryKeys.statisticsPage.all, 'links'] as const,
  },
  
  // Contact
  contact: {
    all: ['contact'] as const,
    submit: () => [...queryKeys.contact.all, 'submit'] as const,
  },
  
  // Download
  download: {
    all: ['download'] as const,
    file: (id: string) => [...queryKeys.download.all, 'file', id] as const,
  },
} as const;
