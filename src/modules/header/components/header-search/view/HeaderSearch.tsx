import styles from './HeaderSearch.module.scss';
import { Search } from '@shared/ui';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

export const HeaderSearch = () => {
  const navigate = useNavigate();

  const handleSearch = useCallback((value: string) => {
    if (!value.trim()) return;
    navigate(`/search/?search=${encodeURIComponent(value)}`);
  }, [navigate]);

  const handleRealSearch = useCallback(async (value: string) => {
    console.log('handleRealSearch called with:', value);
    
    if (!value.trim() || value.length < 2) {
      console.log('Query too short, not navigating');
      return;
    }

    console.log('Navigating to search page with query:', value);
    const searchUrl = `/search/?search=${encodeURIComponent(value)}`;
    
    // Force page reload to ensure fresh results
    if (window.location.pathname === '/search') {
      window.location.href = searchUrl;
    } else {
      navigate(searchUrl);
    }
  }, [navigate]);

  return <Search onSearch={handleSearch} onRealSearch={handleRealSearch} className={styles.search} />;
};
