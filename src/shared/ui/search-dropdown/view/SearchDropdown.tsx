import styles from './SearchDropdown.module.scss';
import { IconSearchGlass } from '@shared/assets/icons';
import { FC, useRef } from 'react';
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

  useOutsideClick(dropdownRef, () => {
    if (isOpen) {
      onClose();
    }
  });

  const handleResultClick = (result: SearchResult) => {
    onSelect?.(result);

    if (result.type && result.id && !result.url) {
      navigate(`/search/${result.type}/${result.id}`);
    } else if (result.url) {
      navigate(result.url);
    } else {
      navigate(`/search/?q=${encodeURIComponent(searchValue)}`);
    }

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

  const hasQuery = Boolean(searchValue.trim());
  const hasHistory = !hasQuery && searchHistory.length > 0;
  const hasResults = hasQuery && searchResults.length > 0;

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
            <span>{hasHistory ? 'История поиска' : 'Поиск'}</span>
          </div>

          <div className={styles.searchResults}>
            {hasHistory ? (
              <button className={styles.clearAllBtn} onClick={handleClearAllHistory} title='Очистить историю'>
                Очистить все
              </button>
            ) : hasQuery ? (
              hasResults ? `Найдено: ${searchResults.length}` : 'Ничего не найдено'
            ) : (
              ''
            )}
          </div>
        </div>

        <div className={styles.resultsList}>
          {hasHistory &&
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
                  title='Удалить'
                >
                  <img src={cancelIcon} alt='Удалить' />
                </button>
              </div>
            ))}

          {hasResults &&
            searchResults.map((result, index) => (
              <div
                key={`${result.type || 'result'}-${result.id}-${index}`}
                className={styles.resultItem}
                onClick={() => handleResultClick(result)}
              >
                <IconSearchGlass />
                <span className={styles.resultTitle}>{result.title}</span>
              </div>
            ))}

          {hasQuery && !hasResults && !hasHistory && (
            <div className={styles.resultItem}>
              <IconSearchGlass />
              <span className={styles.resultTitle}>Совпадений не найдено</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
