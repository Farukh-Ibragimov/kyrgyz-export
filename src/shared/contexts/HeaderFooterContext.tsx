import { HeaderFooterContext } from './HeaderFooterContext.shared';
import { useHeaderFooter } from '@shared/hooks/useMainPageData';
import React, { ReactNode } from 'react';

export const HeaderFooterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useHeaderFooter();

  return (
    <HeaderFooterContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </HeaderFooterContext.Provider>
  );
};
