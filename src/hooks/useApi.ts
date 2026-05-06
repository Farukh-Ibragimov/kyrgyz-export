import { useQuery, useMutation, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import { ApiError } from '../api';

export interface UseApiOptions<T> extends Omit<UseQueryOptions<T, ApiError>, 'queryKey' | 'queryFn'> {
  queryKey: unknown[];
  queryFn: () => Promise<T>;
}

export function useApi<T>({ queryKey, queryFn, ...options }: UseApiOptions<T>) {
  return useQuery<T, ApiError>({
    queryKey,
    queryFn,
    staleTime: 5 * 60 * 1000, // 5 minutes default cache
    gcTime: 10 * 60 * 1000, // 10 minutes garbage collection
    retry: 1, // Only retry once by default
    refetchOnWindowFocus: false, // Don't refetch on window focus
    ...options,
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
