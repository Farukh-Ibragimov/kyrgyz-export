import { ServiceCenterSectionContext } from './ServiceCenterSection.shared';
import { useServiceCenterSection } from '@hooks/useServicesCenter';
import React, { ReactNode } from 'react';

export const ServiceCenterSectionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useServiceCenterSection();

  return (
    <ServiceCenterSectionContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </ServiceCenterSectionContext.Provider>
  );
};
