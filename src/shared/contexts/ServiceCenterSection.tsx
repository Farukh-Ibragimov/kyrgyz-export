import { ServiceCenterSectionContext } from './ServiceCenterSection.shared';
import { useServiceCenterSection } from '@shared/hooks/useMainPageData';
import React, { ReactNode } from 'react';

export const ServiceCenterSectionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useServiceCenterSection();

  return (
    <ServiceCenterSectionContext.Provider value={{ data, isLoading, error }}>
      {children}
    </ServiceCenterSectionContext.Provider>
  );
};
