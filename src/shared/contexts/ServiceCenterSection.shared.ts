import { createContext, useContext } from 'react';
// import { ServiceCenterSection } from '@shared/api/mainApi';
type ServiceCenterSection = any;

interface ServiceCenterSectionContextType {
  data: ServiceCenterSection | undefined;
  isLoading: boolean;
  error: unknown;
}

export const ServiceCenterSectionContext = createContext<
  ServiceCenterSectionContextType | undefined
>(undefined);

export const useServiceCenterSectionContext = () => {
  const context = useContext(ServiceCenterSectionContext);
  if (context === undefined) {
    throw new Error('useServiceCenterSection must be used within a ServiceCenterSectionContext');
  }
  return context;
};
