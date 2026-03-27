import { createContext, useContext } from 'react';
// import { ServiceCenterProf } from '@shared/api/mainApi';
type ServiceCenterProf = any;

interface ServiceCenterProfContextType {
  data: ServiceCenterProf | undefined;
  isLoading: boolean;
  error: unknown;
}

export const ServiceCenterProfContext = createContext<ServiceCenterProfContextType | undefined>(
  undefined,
);

export const useServerCenterProfContext = () => {
  const context = useContext(ServiceCenterProfContext);
  if (context === undefined) {
    throw new Error('useServerCenterProfContext must be used within a ServiceCenterProfContext');
  }
  return context;
};
