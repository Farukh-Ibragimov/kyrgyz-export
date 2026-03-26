import React, { createContext, useContext, ReactNode } from 'react';
import { useHeaderFooter } from '@shared/hooks/useMainPageData';
import { HeaderFooter } from '@shared/api/mainApi';

interface HeaderFooterContextType {
  data: HeaderFooter | undefined;
  isLoading: boolean;
  error: any;
}

const HeaderFooterContext = createContext<HeaderFooterContextType | undefined>(undefined);

export const HeaderFooterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useHeaderFooter();

  return (
    <HeaderFooterContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </HeaderFooterContext.Provider>
  );
};

export const useHeaderFooterContext = () => {
  const context = useContext(HeaderFooterContext);
  if (context === undefined) {
    throw new Error('useHeaderFooterContext must be used within a HeaderFooterProvider');
  }
  return context;
};
