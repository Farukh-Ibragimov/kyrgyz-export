import styles from './SearchDropdown.module.scss';
import { IconSearchGlass } from '@shared/assets/icons';
import { FC, useState, useRef, useEffect } from 'react';
import cn from 'classnames';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { useNavigate } from 'react-router-dom';
import cancelIcon from '@shared/assets/icons/cancel.svg';

interface SearchResult {
  id: string;
  title: string;
  url: string;
}

interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  searchValue: string;
  onSelect?: (result: SearchResult) => void;
  searchHistory?: string[];
  onHistorySelect?: (query: string) => void;
  onDeleteHistoryItem?: (item: string) => void;
  onClearAllHistory?: () => void;
}

const mockResults: SearchResult[] = [
  { id: '1', title: 'Сертификация продукции', url: '/certification' },
  { id: '2', title: 'Шаги к экспорту', url: '/stepsToExport' },
  { id: '3', title: 'Финансовые инструменты', url: '/financialTools' },
  { id: '4', title: 'Экспортный акселератор', url: '/exportAccelerator' },
  { id: '5', title: 'Услуги для экспортеров', url: '/services' },
  { id: '6', title: 'Аналитика и статистика', url: '/analytics' },
  { id: '7', title: 'Академия экспорта', url: '/academy' },
  { id: '8', title: 'Выставки и мероприятия', url: '/exhibitions' },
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
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([]);
  const navigate = useNavigate();

  useOutsideClick(dropdownRef, () => {
    if (isOpen) {
      onClose();
    }
  });

  useEffect(() => {
    if (searchValue.trim()) {
      const filtered = mockResults.filter(result =>
        result.title.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredResults(filtered);
    } else {
      setFilteredResults(mockResults);
    }
  }, [searchValue]);

  const handleResultClick = (result: SearchResult) => {
    onSelect?.(result);
    navigate(result.url);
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
              searchValue.trim() ? (filteredResults.length > 0
                ? `Найдено: ${filteredResults.length}`
                : 'Ничего не найдено') : ''
            )}
          </div>
        </div>

        <div className={styles.resultsList}>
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
                  title="Удалить из истории"
                >
                  <img src={cancelIcon} alt="Удалить" />
                </button>
              </div>
            ))
          ) : filteredResults.length > 0 ? (
            filteredResults.map((result) => (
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
            <div className={styles.noResults}>
              <span>Попробуйте изменить запрос</span>
            </div>
          )}
        </div>

        <div className={styles.consultationButton}>
          <button className={styles.consultationBtn} onClick={handleConsultationClick}>
            Получить консультацию
          </button>
        </div>
      </div>
    </div>
  );
};
