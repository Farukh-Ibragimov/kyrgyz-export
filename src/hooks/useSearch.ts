import { useApi } from './useApi';
import { useDebounce } from './useDebounce';
import { searchService } from '../services/api';
import type { PaginatedResponse, SearchResult } from '../types/api';

export function useSearchSuggestions(query: string, pageSize = 8) {
  const debouncedQuery = useDebounce(query, 300);

  return useApi<PaginatedResponse<SearchResult>>({
    queryKey: ['search-suggestions', debouncedQuery, String(pageSize)],
    queryFn: () =>
      searchService.search({
        q: debouncedQuery,
        page: 1,
        page_size: pageSize,
      }),
    enabled: debouncedQuery.trim().length >= 2,
  });
}
