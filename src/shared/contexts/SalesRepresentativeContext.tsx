import { SalesRepresentativeContext } from './SalesRepresentativeContext.shared';
import { useSalesRepresentative } from '@shared/hooks/useMainPageData';
import React, { ReactNode } from 'react';

export const SalesRepresentativeContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const { data, isLoading, error } = useSalesRepresentative();

  return (
    <SalesRepresentativeContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </SalesRepresentativeContext.Provider>
  );
};
