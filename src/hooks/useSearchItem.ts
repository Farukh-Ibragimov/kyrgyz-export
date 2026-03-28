import { useState, useEffect } from 'react';
import type { SearchResult } from '../types/api';

export const useSearchItem = (id: number, type?: string) => {
  const [data, setData] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSearchItem = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // First try to get from main search API by searching for the specific ID
        let searchUrl = `/api/v1/search/?search=${id}`;
        
        const response = await fetch(searchUrl);
        
        if (!response.ok) {
          throw new Error('Failed to fetch search item');
        }

        const searchResponse = await response.json();
        
        // Find the item with matching ID in the results
        const foundItem = searchResponse.results?.find((item: SearchResult) => item.id === id);
        
        if (foundItem) {
          setData(foundItem);
        } else {
          throw new Error('Item not found');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    if (id && id > 0) {
      fetchSearchItem();
    } else {
      setIsLoading(false);
      setError('Invalid ID');
    }
  }, [id, type]);

  return { data, isLoading, error };
};
