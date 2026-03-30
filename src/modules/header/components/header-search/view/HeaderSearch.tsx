import styles from './HeaderSearch.module.scss';
import { Search } from '@shared/ui';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';
import { useWebSocketSearch } from '@hooks/useWebSocketSearch';

export const HeaderSearch = () => {
  const navigate = useNavigate();
  const { results, search: wsSearch, isLoading } = useWebSocketSearch();

  const handleSearch = useCallback((value: string) => {
    if (!value.trim()) return;
    navigate(`/search/?search=${encodeURIComponent(value)}`);
  }, [navigate]);

  const handleRealSearch = useCallback((value: string) => {
    console.log('WebSocket search called with:', value);
    
    if (!value.trim()) {
      console.log('Query empty, not searching');
      return;
    }

    wsSearch(value);
  }, [wsSearch]);

  return (
    <Search 
      onSearch={handleSearch} 
      onRealSearch={handleRealSearch} 
      searchResults={results}
      isLoading={isLoading}
      className={styles.search} 
    />
  );
};
