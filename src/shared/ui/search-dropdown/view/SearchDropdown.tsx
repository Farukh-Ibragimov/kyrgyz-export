import styles from './SearchDropdown.module.scss';
import { IconSearchGlass } from '@shared/assets/icons';
import { FC, useState, useRef, useEffect } from 'react';
import cn from 'classnames';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { useNavigate } from 'react-router-dom';
import cancelIcon from '@shared/assets/icons/cancel.svg';
import type { SearchResult } from '../../../../types/api';

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  searchValue: string;
  onSelect?: (result: SearchResult) => void;
  searchHistory?: string[];
  onHistorySelect?: (query: string) => void;
  onDeleteHistoryItem?: (item: string) => void;
  onClearAllHistory?: () => void;
  searchResults?: SearchResult[];
}

const mockResults: SearchResult[] = [
  { id: 1, title: 'Сертификация продукции', type: 'page', url: '/certification' },
  { id: 2, title: 'Шаги к экспорту', type: 'page', url: '/stepsToExport' },
  { id: 3, title: 'Финансовые инструменты', type: 'page', url: '/financialTools' },
  { id: 4, title: 'Экспортный акселератор', type: 'page', url: '/exportAccelerator' },
  { id: 5, title: 'Услуги для экспортеров', type: 'page', url: '/services' },
  { id: 6, title: 'Аналитика и статистика', type: 'page', url: '/analytics' },
  { id: 7, title: 'Академия экспорта', type: 'page', url: '/academy' },
  { id: 8, title: 'Выставки и мероприятия', type: 'page', url: '/exhibitions' },
  { id: 9, title: 'Новости', type: 'news', url: '/news' },
  { id: 10, title: 'Партнеры', type: 'partners', url: '/partners' },
  { id: 11, title: 'О нас', type: 'about', url: '/about' },
  { id: 12, title: 'Контакты', type: 'contact', url: '/contact' },
  { id: 13, title: 'Статистика', type: 'statistics', url: '/statistics' },
  { id: 14, title: 'Торговые дома', type: 'trade-houses', url: '/trade-houses' },
  { id: 15, title: 'Мероприятия', type: 'events', url: '/events' },
];

export const SearchDropdown: FC<SearchDropdownProps> = ({
  isOpen,
  onClose,
  searchValue,
  onSelect,
  searchHistory = [],
  onHistorySelect,
  onDeleteHistoryItem,
  onClearAllHistory,
  searchResults = [],
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Force re-render when searchResults changes
  useEffect(() => {
    console.log('SearchDropdown useEffect - searchResults changed:', searchResults);
  }, [searchResults]);

  console.log('SearchDropdown render - searchResults:', searchResults);
  console.log('SearchDropdown render - searchValue:', searchValue);

  useOutsideClick(dropdownRef, () => {
    if (isOpen) {
      onClose();
    }
  });

  const handleResultClick = (result: SearchResult) => {
    onSelect?.(result);
    // Navigate to search details page for real search results
    if (result.type && result.id && !result.url) {
      navigate(`/search/${result.type}/${result.id}`);
    } else if (result.url) {
      // Navigate to URL for mock results or items with explicit URL
      navigate(result.url);
    } else {
      // Fallback to search page with the query
      navigate(`/search/?search=${encodeURIComponent(searchValue)}`);
    }
    onClose();
  };

  const handleConsultationClick = () => {
    navigate('/contact');
    onClose();
  };

  const handleDeleteHistoryItem = (item: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onDeleteHistoryItem?.(item);
  };

  const handleClearAllHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClearAllHistory?.();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className={cn(styles.searchDropdown, {
        [styles.open]: isOpen,
      })}
    >
      <div className={styles.dropdownContent}>
        <div className={styles.searchHeader}>
          <div className={styles.searchInfo}>
            <IconSearchGlass />
            <span>{(!searchValue.trim() && searchHistory.length > 0) ? 'История поиска' : 'Поиск'}</span>
            
          </div>
          <div className={styles.searchResults}>
            {!searchValue.trim() && searchHistory.length > 0 ? (
              <button 
                className={styles.clearAllBtn} 
                onClick={handleClearAllHistory}
                title="Очистить историю"
              >
                Очистить все
              </button>
            ) : (
              searchValue.trim() ? (searchResults.length > 0
                ? `Найдено: ${searchResults.length}`
                : 'Ничего не найдено') : ''
            )}
          </div>
        </div>

        <div className={styles.resultsList}>
          {/* Show search history if no search value */}
          {!searchValue.trim() && searchHistory.length > 0 ? (
            searchHistory.map((query, index) => (
              <div
                key={`history-${index}`}
                className={styles.historyItem}
                onClick={() => onHistorySelect?.(query)}
              >
                <div className={styles.historyContent}>
                  <IconSearchGlass />
                  <span className={styles.resultTitle}>{query}</span>
                </div>
                <button
                  className={styles.deleteBtn}
                  onClick={(e) => handleDeleteHistoryItem(query, e)}
                  title="Удалить"
                >
                  <img src={cancelIcon} alt="Удалить" />
                </button>
              </div>
            ))
          ) : searchResults && searchResults.length > 0 ? (
            // Show real search results
            searchResults.map((result, index) => (
              <div
                key={`${result.type || 'result'}-${result.id}-${index}`}
                className={styles.resultItem}
                onClick={() => handleResultClick(result)}
              >
                <IconSearchGlass />
                <span className={styles.resultTitle}>{result.title}</span>
              </div>
            ))
          ) : searchValue.trim() ? (
            // Show mock results when search has no results
            mockResults.map((result) => (
              <div
                key={result.id}
                className={styles.resultItem}
                onClick={() => handleResultClick(result)}
              >
                <IconSearchGlass />
                <span className={styles.resultTitle}>{result.title}</span>
              </div>
            ))
          ) : (
            // Show mock results when no search value (quick navigation)
            mockResults.slice(0, 5).map((result) => (
              <div
                key={result.id}
                className={styles.resultItem}
                onClick={() => handleResultClick(result)}
              >
                <IconSearchGlass />
                <span className={styles.resultTitle}>{result.title}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
