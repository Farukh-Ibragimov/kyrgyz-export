import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ApiError } from '../api';

export interface UseApiOptions<T> extends Omit<import('@tanstack/react-query').UseQueryOptions<T, ApiError>, 'queryKey' | 'queryFn'> {
  queryKey: unknown[];
  queryFn: () => Promise<T>;
}

export function useApi<T>({ queryKey, queryFn, ...options }: UseApiOptions<T>) {
  return useQuery<T, ApiError>({
    queryKey,
    queryFn,
    staleTime: 5 * 60 * 1000, 
    gcTime: 10 * 60 * 1000, 
    retry: 1, 
    refetchOnWindowFocus: false, 
    ...options,
  });
}

export function useApiParallel<T>(queries: Array<{ queryKey: unknown[]; queryFn: () => Promise<T> }>) {
  const queryClient = useQueryClient();
  
  return useQuery({
    queryKey: ['parallel', ...queries.map(q => q.queryKey)],
    queryFn: async () => {
      const results = await Promise.all(queries.map(q => q.queryFn()));
      return results;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}

export function useApiMutation<T, V = void>(
  mutationFn: (variables: V) => Promise<T>,
  options?: {
    onSuccess?: (data: T) => void;
    onError?: (error: ApiError) => void;
    invalidateQueries?: string[][];
  }
) {
  const queryClient = useQueryClient();

  return useMutation<T, ApiError, V>({
    mutationFn,
    onSuccess: (data) => {
      options?.onSuccess?.(data);
      if (options?.invalidateQueries) {
        options.invalidateQueries.forEach((queryKey) => {
          queryClient.invalidateQueries({ queryKey });
        });
      }
    },
    onError: options?.onError,
  });
}
