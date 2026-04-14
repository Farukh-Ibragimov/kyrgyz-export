import { HeaderFooterContext } from './HeaderFooterContext.shared';
import { useHeaderFooter } from '@hooks/useMainPage';
import React, { ReactNode, useMemo } from 'react';

export const HeaderFooterProvider: React.FC<{ children: ReactNode }> = React.memo(({ children }) => {
  const { data, isLoading, error } = useHeaderFooter();

  const contextValue = useMemo(
    () => ({ data: data?.[0], isLoading, error }),
    [data, isLoading, error]
  );

  return (
    <HeaderFooterContext.Provider value={contextValue}>
      {children}
    </HeaderFooterContext.Provider>
  );
});

HeaderFooterProvider.displayName = 'HeaderFooterProvider';
