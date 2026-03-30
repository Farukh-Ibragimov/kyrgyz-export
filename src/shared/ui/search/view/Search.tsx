import styles from './Search.module.scss';
import SearchIconGray from '../../../assets/icons/search icon gray.svg';
import SearchIconWhite from '../../../assets/icons/search icon white.svg';
import { SearchProps } from '../types/types';
import { SearchDropdown } from '@shared/ui';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SearchResult } from '../../../../types/api';

export const Search: React.FC<SearchProps> = ({
  variant = 'default',
  placeholder = 'Поиск',
  value = '',
  onChange,
  onSearch,
  onRealSearch,
  searchResults = [],
  isLoading = false,
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const history = localStorage.getItem('kyrgyz_export_search_history');
      if (history) {
        setSearchHistory(JSON.parse(history));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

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
    const newHistory = [
      query.trim(),
      ...searchHistory.filter((item) => item !== query.trim()),
    ].slice(0, 5);
    setSearchHistory(newHistory);
    try {
      localStorage.setItem('kyrgyz_export_search_history', JSON.stringify(newHistory));
    } catch (e) {
      console.error(e);
    }
  };

  const deleteHistoryItem = (itemToDelete: string) => {
    const newHistory = searchHistory.filter((item) => item !== itemToDelete);
    setSearchHistory(newHistory);
    try {
      localStorage.setItem('kyrgyz_export_search_history', JSON.stringify(newHistory));
    } catch (e) {
      console.error(e);
    }
  };

  const clearAllHistory = () => {
    setSearchHistory([]);
    try {
      localStorage.removeItem('kyrgyz_export_search_history');
    } catch (e) {
      console.error(e);
    }
  };

  const searchClass = `
    ${styles.search}
    ${styles[variant]}
    ${className}
  `.trim();

  const searchIcon = variant === 'variant2' ? SearchIconWhite : SearchIconGray;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    console.log('Search handleChange:', newValue);
    setInputValue(newValue);
    onChange?.(newValue);
    setIsDropdownOpen(true);
    // Trigger real-time search without navigation
    console.log('Calling onRealSearch with:', newValue);
    onRealSearch?.(newValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addSearchToHistory(inputValue);
      onSearch?.(inputValue);
      setIsDropdownOpen(false);
    }
    if (e.key === 'Escape') {
      setIsDropdownOpen(false);
    }
  };

  const handleSearchClick = () => {
    addSearchToHistory(inputValue);
    onSearch?.(inputValue);
    setIsDropdownOpen(false);
  };

  const handleFocus = () => {
    setIsDropdownOpen(true);
  };

  const handleDropdownClose = () => {
    setIsDropdownOpen(false);
  };

  const handleResultSelect = (result: SearchResult) => {
    // Use url field for navigation
    if (result.url) {
      navigate(result.url);
    } else {
      // If no URL, navigate to search page with the query
      navigate(`/search/?search=${encodeURIComponent(inputValue)}`);
    }
    setIsDropdownOpen(false);
  };

  const handleClearInput = () => {
    setInputValue('');
    onChange?.('');
  };

  const handleHistorySelect = (query: string) => {
    setInputValue(query);
    addSearchToHistory(query);
    onSearch?.(query);
    setIsDropdownOpen(false);
  };

  return (
    <div ref={searchRef} className={styles.searchWrapper}>
      <div className={searchClass}>
        <img
          src={searchIcon}
          alt='Search'
          className={styles.searchIcon}
          onClick={handleSearchClick}
        />

        <input
          type='text'
          className={styles.input}
          placeholder={placeholder}
          value={inputValue}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          onFocus={handleFocus}
        />

        {inputValue && (
          <button
            className={styles.clearButton}
            onClick={handleClearInput}
            aria-label='Clear search'
          >
            ×
          </button>
        )}
      </div>

      <SearchDropdown
        isOpen={isDropdownOpen}
        onClose={handleDropdownClose}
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
