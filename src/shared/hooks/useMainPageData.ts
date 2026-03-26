import { useQuery } from '@tanstack/react-query';
import { mainApi } from '@shared/api/mainApi';

export const useBanner = () => {
  return useQuery({
    queryKey: ['banner'],
    queryFn: mainApi.getBanner,
  });
};

export const usePathPages = () => {
  return useQuery({
    queryKey: ['pathPages'],
    queryFn: mainApi.getPathPages,
  });
};

export const useStatistics = () => {
  return useQuery({
    queryKey: ['statistics'],
    queryFn: mainApi.getStatistics,
  });
};

export const useExportBenefits = () => {
  return useQuery({
    queryKey: ['exportBenefits'],
    queryFn: mainApi.getExportBenefits,
  });
};

export const useExportGuide = () => {
  return useQuery({
    queryKey: ['exportGuide'],
    queryFn: mainApi.getExportGuide,
  });
};

export const useHeaderFooter = () => {
  return useQuery({
    queryKey: ['headerFooter'],
    queryFn: mainApi.getHeaderFooter,
  });
};

export const useExhibitions = () => {
  return useQuery({
    queryKey: ['exhibitions'],
    queryFn: mainApi.getExhibitions,
  });
};

export const useNews = () => {
  return useQuery({
    queryKey: ['news'],
    queryFn: mainApi.getNews,
  });
};

export const useAnalyticsProducts = () => {
  return useQuery({
    queryKey: ['analyticsProducts'],
    queryFn: mainApi.getAnalyticsProducts,
  });
};

export const useAnalyticsProductDetail = (id: number) => {
  return useQuery({
    queryKey: ['analyticsProductDetail', id],
    queryFn: () => mainApi.getAnalyticsProductDetail(id),
    enabled: !!id,
  });
};

export const useAnalyticsBanner = () => {
  return useQuery({
    queryKey: ['analyticsBanner'],
    queryFn: mainApi.getAnalyticsBanner,
  });
};

export const useAnalyticsFilters = () => {
  return useQuery({
    queryKey: ['analyticsFilters'],
    queryFn: mainApi.getAnalyticsFilters,
  });
};

export const useAnalyticsProductsFiltered = (filters: {
  product?: number;
  country?: number;
  year?: number;
  category?: number;
}) => {
  return useQuery({
    queryKey: ['analyticsProductsFiltered', filters],
    queryFn: () => mainApi.getAnalyticsProductsFiltered(filters),
  });
};

export const useExportAcademyCards = () => {
  return useQuery({
    queryKey: ['exportAcademyCards'],
    queryFn: mainApi.getExportAcademyCards,
  });
};

export const useExportAcademyCardDetail = (id: number) => {
  return useQuery({
    queryKey: ['exportAcademyCardDetail', id],
    queryFn: () => mainApi.getExportAcademyCardDetail(id),
    enabled: !!id,
  });
};

export const useExportAcademySections = () => {
  return useQuery({
    queryKey: ['exportAcademySections'],
    queryFn: mainApi.getExportAcademySections,
  });
};

export const useExportAcademyBanner = () => {
  return useQuery({
    queryKey: ['exportAcademyBanner'],
    queryFn: mainApi.getExportAcademyBanner,
  });
};

export const useExportAcademyFilters = () => {
  return useQuery({
    queryKey: ['exportAcademyFilters'],
    queryFn: mainApi.getExportAcademyFilters,
  });
};

export const useExportAcademyCardsFiltered = (filters: {
  product?: number;
  country?: number;
  year?: number;
  category?: number;
}) => {
  return useQuery({
    queryKey: ['exportAcademyCardsFiltered', filters],
    queryFn: () => mainApi.getExportAcademyCardsFiltered(filters),
  });
};

export const useCertificationBanner = () => {
  return useQuery({
    queryKey: ['certificationBanner'],
    queryFn: mainApi.getCertificationBanner,
  });
};

export const useCertificationList = () => {
  return useQuery({
    queryKey: ['certification-list'],
    queryFn: mainApi.getCertificationList,
  });
};

export const useMissionBanner = () => {
  return useQuery({
    queryKey: ['mission-banner'],
    queryFn: mainApi.getMissionBanner,
  });
};

export const useMissionCards = () => {
  return useQuery({
    queryKey: ['mission-cards'],
    queryFn: mainApi.getMissionCards,
  });
};

export const useMissionDetail = (id: number) => {
  return useQuery({
    queryKey: ['mission-detail', id],
    queryFn: () => mainApi.getMissionDetail(id),
  });
};

export const useTradingHouseBanner = () => {
  return useQuery({
    queryKey: ['tradinghouse-banner'],
    queryFn: mainApi.getTradingHouseBanner,
  });
};

export const useSalesRepresentative = () => {
  return useQuery({
    queryKey: ['sales-representative'],
    queryFn: mainApi.getSalesRepresentative,
  });
};

export const useTradingHouses = () => {
  return useQuery({
    queryKey: ['trading-houses'],
    queryFn: mainApi.getTradingHouses,
  });
};

export const useServiceCenterSection = () => {
  return useQuery({
    queryKey: ['service-section'],
    queryFn: mainApi.getServiceCenterSection,
  });
};

export const useServiceCenterBanner = () => {
  return useQuery({
    queryKey: ['service-banner'],
    queryFn: mainApi.getServiceCenterBanner,
  });
};

export const useServiceCenterProf = () => {
  return useQuery({
    queryKey: ['service-prof'],
    queryFn: mainApi.getServiceCenterProf,
  });
};

export const useFinanceBanner = () => {
  return useQuery({
    queryKey: ['finance-banner'],
    queryFn: mainApi.getFinanceBanner,
  });
};

export const useFinanceBlock = () => {
  return useQuery({
    queryKey: ['finance-block'],
    queryFn: mainApi.getFinanceBlock,
  });
};
