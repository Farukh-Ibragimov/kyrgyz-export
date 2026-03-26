import { createContext, useContext } from 'react';
import { HeaderFooter } from '@shared/api/mainApi';

interface HeaderFooterContextType {
  data: HeaderFooter | undefined;
  isLoading: boolean;
  error: unknown;
}

export const HeaderFooterContext = createContext<HeaderFooterContextType | undefined>(undefined);

export const useHeaderFooterContext = () => {
  const context = useContext(HeaderFooterContext);
  if (context === undefined) {
    throw new Error('useHeaderFooterContext must be used within a HeaderFooterProvider');
  }
  return context;
};
