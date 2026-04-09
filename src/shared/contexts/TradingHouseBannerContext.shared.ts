import { createContext, useContext } from 'react';
type TradingHouseBanner = any;

interface TradingHouseBannerContextType {
  data: TradingHouseBanner | undefined;
  isLoading: boolean;
  error: unknown;
}

export const TradingHouseBannerContext = createContext<TradingHouseBannerContextType | undefined>(
  undefined,
);

export const useTradingHouseBannerContext = () => {
  const context = useContext(TradingHouseBannerContext);
  if (context === undefined) {
    throw new Error('useTradingHouseBannerContext must be used within a TradingHouseBannerContext');
  }
  return context;
};
