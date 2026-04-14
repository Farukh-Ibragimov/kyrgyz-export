import { ServiceCenterSectionContext } from './ServiceCenterSection.shared';
import { useServiceCenterSection } from '@hooks/useServicesCenter';
import React, { ReactNode, useMemo } from 'react';

export const ServiceCenterSectionProvider: React.FC<{ children: ReactNode }> = React.memo(({ children }) => {
  const { data, isLoading, error } = useServiceCenterSection();

  const contextValue = useMemo(
    () => ({ data: data?.[0], isLoading, error }),
    [data, isLoading, error]
  );

  return (
    <ServiceCenterSectionContext.Provider value={contextValue}>
      {children}
    </ServiceCenterSectionContext.Provider>
  );
});

ServiceCenterSectionProvider.displayName = 'ServiceCenterSectionProvider';
