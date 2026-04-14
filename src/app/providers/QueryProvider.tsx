import { ApiError } from '../../api';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        const apiError = error as unknown as ApiError;
        if (apiError.status === 404) return false;
        if (apiError.status === 401) return false;
        if (apiError.status === 403) return false;
        if (apiError.status === 400) return false;
        return failureCount < 1;
      },
      retryDelay: 1000,
      staleTime: 30 * 60 * 1000,
      gcTime: 60 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      refetchOnMount: false,
    },
    mutations: {
      retry: (failureCount, error) => {
        const apiError = error as unknown as ApiError;
        if (apiError.status === 404) return false;
        if (apiError.status === 401) return false;
        if (apiError.status === 403) return false;
        if (apiError.status === 400) return false;
        return failureCount < 1;
      },
      retryDelay: 1000,
    },
  },
});

interface QueryProviderProps {
  children: ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
