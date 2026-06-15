import { useEffect, useState } from 'react';

interface AdaptiveItemsConfig {
  desktop?: number;
  tablet?: number;
  mobile?: number;
}

export const useAdaptiveItemsPerPage = (config: AdaptiveItemsConfig = {}) => {
  const { desktop = 9, tablet = 8, mobile = 5 } = config;

  const [itemsPerPage, setItemsPerPage] = useState(desktop);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const tabletQuery = window.matchMedia('(max-width: 1200px)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const handleResize = () => {
      let nextValue = desktop;

      if (mobileQuery.matches) {
        nextValue = mobile;
      } else if (tabletQuery.matches) {
        nextValue = tablet;
      }

      setItemsPerPage((prev) => {
        if (prev !== nextValue) {
          setResetKey((k) => k + 1);
          return nextValue;
        }
        return prev;
      });
    };

    handleResize();

    tabletQuery.addEventListener('change', handleResize);
    mobileQuery.addEventListener('change', handleResize);

    return () => {
      tabletQuery.removeEventListener('change', handleResize);
      mobileQuery.removeEventListener('change', handleResize);
    };
  }, [desktop, tablet, mobile]);

  return { itemsPerPage, resetKey };
};