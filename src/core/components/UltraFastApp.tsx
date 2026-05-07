import { FC, useEffect } from 'react';
import { UltraFastRouter } from '../router/UltraFastRouter';
import { useGlobalPrefetch } from '../hooks/useInstantNavigation';
import { ultraFastApiService } from '../api/UltraFastApiService';

export const UltraFastApp: FC<{ children: React.ReactNode }> = ({ children }) => {
  useGlobalPrefetch();

  useEffect(() => {
    const preloadCriticalData = async () => {
      try {
        await ultraFastApiService.prefetchAllPages();
      } catch (error) {
        console.warn('Critical data prefetch failed:', error);
      }
    };

    preloadCriticalData();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        setTimeout(() => {
          ultraFastApiService.prefetchPage('certification');
        }, 100);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleWindowFocus = () => {
      ultraFastApiService.prefetchPage('certification');
    };

    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, []);

  return (
    <UltraFastRouter>
      {children}
    </UltraFastRouter>
  );
};
