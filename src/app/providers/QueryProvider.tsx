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
        if (apiError.status >= 500) return failureCount < 2; // Retry server errors twice
        return failureCount < 1;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 5000), // Exponential backoff
      staleTime: 5 * 60 * 1000, // 5 minutes default stale time
      gcTime: 30 * 60 * 1000, // 30 minutes garbage collection
      refetchOnWindowFocus: false,
      refetchOnReconnect: true, // Refetch on reconnect
      refetchOnMount: false,
      networkMode: 'online', // Only fetch when online
      structuralSharing: true, // Enable structural sharing for performance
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
      networkMode: 'online',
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
