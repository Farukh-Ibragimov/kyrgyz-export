import { TradingHousesContext } from './TradingHousesContext.shared';
import { useTradingHouses } from '@shared/hooks/useMainPageData';
import React, { ReactNode } from 'react';

export const TradingHousesContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useTradingHouses();

  return (
    <TradingHousesContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </TradingHousesContext.Provider>
  );
};
