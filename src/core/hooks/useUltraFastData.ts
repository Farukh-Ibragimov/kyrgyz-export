import { useState, useEffect, useCallback, useRef } from 'react';
import { ultraFastApi } from '../api/UltraFastApi';
import { batchApiService } from '../api/BatchApiService';
import { cacheManager } from '../cache/CacheManager';

export function useUltraFastData<T>(
  endpoint: string,
  options?: {
    immediate?: boolean;
    prefetchOnHover?: boolean;
    ttl?: number;
    fallback?: T;
  }
) {
  const [data, setData] = useState<T | undefined>(options?.fallback);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  const cacheKey = `GET:${endpoint}`;

  const loadInstantly = useCallback(async () => {
    const cached = cacheManager.get<T>(cacheKey);
    if (cached && mountedRef.current) {
      setData(cached);
      return cached;
    }

    setLoading(true);
    setError(null);

    try {
      let result: T;
      
      if (endpoint === 'certification-batch') {
        result = await batchApiService.getCertificationBatchData() as T;
      } else if (endpoint === 'analytics-batch') {
        result = await batchApiService.getAnalyticsBatchData() as T;
      } else if (endpoint === 'academy-batch') {
        result = await batchApiService.getAcademyBatchData() as T;
      } else if (endpoint === 'services-batch') {
        result = await batchApiService.getServicesBatchData() as T;
      } else {
        result = await ultraFastApi.get<T>(endpoint);
      }
      
      if (mountedRef.current) {
        setData(result);
      }
      return result;
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
      throw err;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [endpoint, cacheKey]);

  const prefetch = useCallback(() => {
    ultraFastApi.schedulePrefetch(endpoint);
  }, [endpoint]);

  useEffect(() => {
    if (options?.immediate !== false) {
      loadInstantly();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [loadInstantly, options?.immediate]);

  return {
    data,
    loading,
    error,
    refetch: loadInstantly,
    prefetch,
  };
}

export function useUltraFastBatch<T>(
  endpoints: string[],
  options?: {
    immediate?: boolean;
    prefetchOnHover?: boolean;
  }
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  const loadBatch = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const results = await ultraFastApi.getMultiple<T>(
        endpoints.map(endpoint => ({ endpoint }))
      );
      
      if (mountedRef.current) {
        setData(results);
      }
      return results;
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
      throw err;
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, [endpoints]);

  useEffect(() => {
    if (options?.immediate !== false && endpoints.length > 0) {
      loadBatch();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [loadBatch, endpoints, options?.immediate]);

  return {
    data,
    loading,
    error,
    refetch: loadBatch,
  };
}

export function useCriticalDataPrefetch(paths: string[]) {
  useEffect(() => {
    ultraFastApi.prefetchCritical(paths);
  }, [paths]);
}
