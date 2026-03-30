import { useState, useEffect } from 'react';
import { apiClient } from '../api';
import type { SearchResult } from '../types/api';

export const useSearchItem = (id: number, type?: string, model?: string) => {
  const [data, setData] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSearchItem = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Search by app name (type) to get all items from that app
        // Then filter by ID and model
        const searchQuery = type || 'item';
        
        console.log('useSearchItem searching by app:', { id, type, model, searchQuery });
        
        const response = await apiClient.get<{results: SearchResult[]; count?: number}>('search/', {
          search: searchQuery
        });
        
        console.log('useSearchItem API response:', { 
          count: response.data.count, 
          resultsLength: response.data.results?.length,
          firstResult: response.data.results?.[0]
        });
        
        // Find the item with matching ID and model in the results
        const foundItem = response.data.results?.find((item: SearchResult) => {
          const idMatch = item.id === id;
          const modelMatch = model ? item._meta?.model === model : true;
          console.log('Checking item:', { itemId: item.id, itemModel: item._meta?.model, idMatch, modelMatch });
          return idMatch && modelMatch;
        });
        
        console.log('useSearchItem found:', foundItem ? 'yes' : 'no');
        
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
  }, [id, type, model]);

  return { data, isLoading, error };
};
