import { useCallback, useState } from 'react';
import { useApi } from './useApi';
import { searchService } from '../services/api';
import type { PaginatedResponse, SearchResult } from '../types/api';

interface UseSearchResultsReturn {
  results: SearchResult[];
  totalCount: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  search: (query: string, page?: number, pageSize?: number) => void;
  getItem: (id: number, itemType?: string) => void;
  itemDetail: SearchResult | null;
  disconnect: () => void;
  isConnected: boolean;
}

interface SearchState {
  query: string;
  page: number;
  pageSize: number;
}

interface SearchItemState {
  id: number;
  itemType?: string;
}

const INITIAL_SEARCH_STATE: SearchState = {
  query: '',
  page: 1,
  pageSize: 10,
};

export const useSearchResults = (): UseSearchResultsReturn => {
  const [searchState, setSearchState] = useState<SearchState>(INITIAL_SEARCH_STATE);
  const [searchItemState, setSearchItemState] = useState<SearchItemState | null>(null);

  const searchQuery = useApi<PaginatedResponse<SearchResult>>({
    queryKey: [
      'search-page',
      searchState.query,
      String(searchState.page),
      String(searchState.pageSize),
    ],
    queryFn: () =>
      searchService.search({
        q: searchState.query,
        page: searchState.page,
        page_size: searchState.pageSize,
      }),
    enabled: searchState.query.trim().length >= 2,
    staleTime: 2 * 60 * 1000, // 2 minutes for search results
  });

  const searchItemQuery = useApi<SearchResult>({
    queryKey: [
      'search-page-item',
      String(searchItemState?.id ?? 0),
      searchItemState?.itemType ?? '',
    ],
    queryFn: () =>
      searchService.getItem({
        id: searchItemState!.id,
        type: searchItemState?.itemType,
      }),
    enabled: Boolean(searchItemState?.id),
  });

  const search = useCallback((query: string, page: number = 1, pageSize: number = 10) => {
    setSearchState({
      query: query.trim(),
      page,
      pageSize,
    });
  }, []);

  const getItem = useCallback((id: number, itemType?: string) => {
    if (!id || id < 1) {
      return;
    }
    setSearchItemState({ id, itemType });
  }, []);

  const disconnect = useCallback(() => {
    setSearchState(INITIAL_SEARCH_STATE);
    setSearchItemState(null);
  }, []);

  return {
    results: searchQuery.data?.results ?? [],
    totalCount: searchQuery.data?.count ?? 0,
    totalPages: searchQuery.data?.total_pages ?? 0,
    isLoading: searchQuery.isLoading || searchItemQuery.isLoading,
    error: searchQuery.error?.message ?? searchItemQuery.error?.message ?? null,
    search,
    getItem,
    itemDetail: searchItemQuery.data ?? null,
    disconnect,
    isConnected: true,
  };
};
