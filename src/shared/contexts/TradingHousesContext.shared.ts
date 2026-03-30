import { createContext, useContext } from 'react';
// import { TradingHouses } from '@shared/api/mainApi';
type TradingHouses = any;

interface TradingHousesContextType {
  data: TradingHouses | undefined;
  isLoading: boolean;
  error: unknown;
}

export const TradingHousesContext = createContext<TradingHousesContextType | undefined>(undefined);

export const useTradingHousesContext = () => {
  const context = useContext(TradingHousesContext);
  if (context === undefined) {
    throw new Error('TradingHousesContext must be used within a TradingHousesContextProvider');
  }
  return context;
};
