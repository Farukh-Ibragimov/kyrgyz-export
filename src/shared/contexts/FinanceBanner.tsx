import { FinanceBannerContext } from './FinanceBanner.shared';
import { useFinanceBanner } from '@shared/hooks/useMainPageData';
import { ReactNode } from 'react';

export const FinanceBannerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useFinanceBanner();

  return (
    <FinanceBannerContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </FinanceBannerContext.Provider>
  );
};
