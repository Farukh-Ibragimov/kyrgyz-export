import { ServiceCenterProfContext } from './ServiceCenterProfContext.shared';
import { useServiceCenterProf } from '@hooks/useServicesCenter';
import { ReactNode } from 'react';

export const ServiceCenterProfProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useServiceCenterProf();

  return (
    <ServiceCenterProfContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </ServiceCenterProfContext.Provider>
  );
};
