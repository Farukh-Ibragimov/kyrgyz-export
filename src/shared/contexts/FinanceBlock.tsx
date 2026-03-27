import { FinanceBlockContext } from './FinanceBlock.shared';
import { useFinanceBlock } from '@hooks/useFinance';
import { ReactNode } from 'react';

export const FinanceBlockProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useFinanceBlock();

  return (
    <FinanceBlockContext.Provider value={{ data, isLoading, error }}>
      {children}
    </FinanceBlockContext.Provider>
  );
};
