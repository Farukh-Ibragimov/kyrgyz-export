import { createContext, useContext } from 'react';
// import { FinanceBlock } from '@shared/api/mainApi';
type FinanceBlock = any;

interface FinanceBlockContextType {
  data: FinanceBlock | undefined;
  isLoading: boolean;
  error: unknown;
}

export const FinanceBlockContext = createContext<FinanceBlockContextType | undefined>(undefined);

export const useFinanceBlockContext = () => {
  const context = useContext(FinanceBlockContext);
  if (context === undefined) {
    throw new Error('useFinanceBlockContext must be used within a FinanceBlockContext');
  }
  return context;
};
