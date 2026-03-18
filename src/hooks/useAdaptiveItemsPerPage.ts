import { useEffect, useState } from 'react';

export const useAdaptiveItemsPerPage = () => {
  const [itemsPerPage, setItemsPerPage] = useState(9);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const tabletQuery = window.matchMedia('(max-width: 1024px)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const handleResize = () => {
      let nextValue = 9;

      if (mobileQuery.matches) {
        nextValue = 5;
      } else if (tabletQuery.matches) {
        nextValue = 8;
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
  }, []);

  return { itemsPerPage, resetKey };
};
