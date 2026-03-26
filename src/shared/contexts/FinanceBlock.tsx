import { FinanceBlockContext } from './FinanceBlock.shared';
import { useFinanceBlock } from '@shared/hooks/useMainPageData';
import { ReactNode } from 'react';

export const FinanceBlockProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data, isLoading, error } = useFinanceBlock();

  return (
    <FinanceBlockContext.Provider value={{ data: data?.[0], isLoading, error }}>
      {children}
    </FinanceBlockContext.Provider>
  );
};
