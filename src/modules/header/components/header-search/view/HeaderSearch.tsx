import styles from './HeaderSearch.module.scss';
import { Search } from '@shared/ui';
import { useNavigate } from 'react-router-dom';

export const HeaderSearch = () => {
  const navigate = useNavigate();

  const handleSearch = (value: string) => {
    if (!value.trim()) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return <Search onSearch={handleSearch} className={styles.search} />;
};
