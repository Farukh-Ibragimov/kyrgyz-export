import styles from './HeaderSearch.module.scss';
import { Search } from '@shared/ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';
import { useSearchSuggestions } from '@hooks/useSearch';

export const HeaderSearch = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') ?? '';

  const { data, isLoading } = useSearchSuggestions(q);
  const search = data?.results ?? [];

  const handleSearch = useCallback((value: string) => {
    if (!value.trim()) return;
    navigate(`/search/?q=${encodeURIComponent(value)}`);
  }, [navigate]);

  const handleRealSearch = useCallback(() => {
  }, []);

  return (
    <Search 
      onSearch={handleSearch} 
      onRealSearch={handleRealSearch} 
      searchResults={search || []}
      isLoading={isLoading}
      className={styles.search} 
    />
  );
};
