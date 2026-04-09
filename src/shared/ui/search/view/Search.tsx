import styles from './Search.module.scss';
import SearchIconGray from '../../../assets/icons/search icon gray.svg';
import SearchIconWhite from '../../../assets/icons/search icon white.svg';
import { SearchProps } from '../types/types';
import { SearchDropdown } from '@shared/ui';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { SearchResult } from '../../../../types/api';

export const Search: React.FC<SearchProps> = ({
  variant = 'default',
  placeholder = 'Поиск',
  value = '',
  onChange,
  onSearch,
  onRealSearch,
  searchResults = [],
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    try {
      const history = localStorage.getItem('kyrgyz_export_search_history');
      if (history) {
        setSearchHistory(JSON.parse(history));
      }
    } catch {}
  }, []);

  useEffect(() => {
    const queryFromUrl = searchParams.get('q');
    if (queryFromUrl !== null && queryFromUrl !== inputValue) {
      setInputValue(queryFromUrl);
    }
  }, [searchParams, inputValue]);

  const debouncedSearch = useCallback(
    (query: string) => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      debounceTimeoutRef.current = setTimeout(() => {
        if (query.trim()) {
          setSearchParams({ q: query.trim() });
        } else {
          const newParams = new URLSearchParams(searchParams);
          newParams.delete('q');
          setSearchParams(newParams);
        }
        onRealSearch?.(query);
      }, 300);
    },
    [onRealSearch, setSearchParams, searchParams],
  );

  useEffect(() => {
    if (!isDropdownOpen) {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isDropdownOpen]);

  const addSearchToHistory = (query: string) => {
    if (!query.trim()) return;
    const newHistory = [query.trim(), ...searchHistory.filter((item) => item !== query.trim())].slice(
      0,
      5,
    );
    setSearchHistory(newHistory);
    try {
      localStorage.setItem('kyrgyz_export_search_history', JSON.stringify(newHistory));
    } catch {}
  };

  const deleteHistoryItem = (itemToDelete: string) => {
    const newHistory = searchHistory.filter((item) => item !== itemToDelete);
    setSearchHistory(newHistory);
    try {
      localStorage.setItem('kyrgyz_export_search_history', JSON.stringify(newHistory));
    } catch {}
  };

  const clearAllHistory = () => {
    setSearchHistory([]);
    try {
      localStorage.removeItem('kyrgyz_export_search_history');
    } catch {}
  };

  const searchClass = `
    ${styles.search}
    ${styles[variant]}
    ${className}
  `.trim();

  const searchIcon = variant === 'variant2' ? SearchIconWhite : SearchIconGray;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange?.(newValue);
    setIsDropdownOpen(true);
    debouncedSearch(newValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }

      addSearchToHistory(inputValue);
      if (inputValue.trim()) {
        setSearchParams({ q: inputValue.trim() });
      } else {
        const newParams = new URLSearchParams(searchParams);
        newParams.delete('q');
        setSearchParams(newParams);
      }
      onSearch?.(inputValue);
      setIsDropdownOpen(false);
    }

    if (e.key === 'Escape') {
      setIsDropdownOpen(false);
    }
  };

  const handleSearchClick = () => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    addSearchToHistory(inputValue);
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    } else {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('q');
      setSearchParams(newParams);
    }
    onSearch?.(inputValue);
    setIsDropdownOpen(false);
  };

  const handleResultSelect = (result: SearchResult) => {
    if (result.url) {
      navigate(result.url);
    } else {
      navigate(`/search/?q=${encodeURIComponent(inputValue)}`);
    }
    setIsDropdownOpen(false);
  };

  const handleClearInput = () => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    setInputValue('');
    onChange?.('');
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('q');
    setSearchParams(newParams);
  };

  const handleHistorySelect = (query: string) => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    setInputValue(query);
    addSearchToHistory(query);
    setSearchParams({ q: query });
    onSearch?.(query);
    setIsDropdownOpen(false);
  };

  return (
    <div className={styles.searchWrapper}>
      <div className={searchClass}>
        <img src={searchIcon} alt='Search' className={styles.searchIcon} onClick={handleSearchClick} />

        <input
          type='text'
          className={styles.input}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          onFocus={() => setIsDropdownOpen(true)}
        />

        {inputValue && (
          <button className={styles.clearButton} onClick={handleClearInput} aria-label='Clear search'>
            ×
          </button>
        )}
      </div>

      <SearchDropdown
        isOpen={isDropdownOpen}
        onClose={() => setIsDropdownOpen(false)}
        searchValue={inputValue}
        onSelect={handleResultSelect}
        searchHistory={searchHistory}
        onHistorySelect={handleHistorySelect}
        onDeleteHistoryItem={deleteHistoryItem}
        onClearAllHistory={clearAllHistory}
        searchResults={searchResults}
      />
    </div>
  );
};
