import { createContext, useContext } from 'react';
// import { FinanceBanner } from '@shared/api/mainApi';
type FinanceBanner = any;

interface FinanceBannerContextType {
  data: FinanceBanner | undefined;
  isLoading: boolean;
  error: unknown;
}

export const FinanceBannerContext = createContext<FinanceBannerContextType | undefined>(undefined);

export const useFinanceBannerContext = () => {
  const context = useContext(FinanceBannerContext);
  if (context === undefined) {
    throw new Error('useFinanceBannerContext must be used within a FinanceBannerContext');
  }
  return context;
};
