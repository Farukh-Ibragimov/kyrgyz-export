import { useEffect, useCallback } from 'react';
import { ultraFastApiService } from '../api/UltraFastApiService';

export function useInstantNavigation() {
  const preloadOnHover = useCallback((page: string) => {
    ultraFastApiService.prefetchPage(page);
  }, []);

  const preloadOnClick = useCallback((page: string) => {
    ultraFastApiService.prefetchPage(page);
  }, []);
  const navigate = useCallback((page: string) => {
    ultraFastApiService.prefetchPage(page);
    
    window.location.href = `/${page}`;
  }, []);

  return {
    preloadOnHover,
    preloadOnClick,
    navigate,
  };
}

export function useGlobalPrefetch() {
  useEffect(() => {
    const timeout = setTimeout(() => {
      ultraFastApiService.prefetchAllPages();
    }, 200);

    return () => clearTimeout(timeout);
  }, []);
}
