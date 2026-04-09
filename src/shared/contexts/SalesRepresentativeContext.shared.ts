import { createContext, useContext } from 'react';
type SalesRepresentative = any;

interface SalesRepresentativeContextType {
  data: SalesRepresentative | undefined;
  isLoading: boolean;
  error: unknown;
}

export const SalesRepresentativeContext = createContext<SalesRepresentativeContextType | undefined>(
  undefined,
);

export const useSalesRepresentativeContext = () => {
  const context = useContext(SalesRepresentativeContext);
  if (context === undefined) {
    throw new Error(
      'useSalesRepresentativeContext must be used within a SalesRepresentativeContextProvider',
    );
  }
  return context;
};
