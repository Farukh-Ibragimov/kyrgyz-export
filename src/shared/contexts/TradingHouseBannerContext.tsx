import { TradingHouseBannerContext } from './TradingHouseBannerContext.shared';
import { useTradingHouseBanner } from '@shared/hooks/useMainPageData';
import { ReactNode } from 'react';

export const TradingHouseBannerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useTradingHouseBanner();

  return (
    <TradingHouseBannerContext.Provider value={{ data, isLoading, error }}>
      {children}
    </TradingHouseBannerContext.Provider>
  );
};
