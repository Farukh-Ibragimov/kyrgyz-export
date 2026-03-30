import { useState } from 'react';
import { useApi } from './useApi';
import { useDebounce } from './useDebounce';
import { searchService } from '../services/api';
import type { SearchResult, SearchParams, PaginatedResponse } from '../types/api';

export function useSearch(initialQuery = '', initialPageSize = 10) {
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(initialPageSize);
  const [type, setType] = useState<string | undefined>();

  const debouncedQuery = useDebounce(query, 300);
  const debouncedType = useDebounce(type, 300);

  const searchParams: SearchParams = {
    q: debouncedQuery,
    page,
    page_size: pageSize,
    type: debouncedType,
  };

  const {
    data: searchResults,
    isLoading,
    error,
    refetch,
  } = useApi<PaginatedResponse<SearchResult>>({
    queryKey: ['search', JSON.stringify(searchParams)],
    queryFn: () => searchService.search(searchParams),
    enabled: !!debouncedQuery && debouncedQuery.length >= 2,
  });

  const handleSearch = (newQuery: string) => {
    setQuery(newQuery);
    setPage(1);
  };

  const handleTypeFilter = (newType: string | undefined) => {
    setType(newType);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const reset = () => {
    setQuery('');
    setPage(1);
    setType(undefined);
  };

  return {
    query,
    setQuery: handleSearch,
    type,
    setType: handleTypeFilter,
    page,
    setPage: handlePageChange,
    results: searchResults?.results || [],
    totalCount: searchResults?.count || 0,
    isLoading,
    error,
    refetch,
    reset,
    hasNextPage: false,
    hasPreviousPage: page > 1,
  };
}
