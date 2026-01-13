import styles from './Search.module.scss';
import SearchIconGray from '../../../assets/icons/search icon gray.svg';
import SearchIconWhite from '../../../assets/icons/search icon white.svg';
import { SearchProps } from '../types/types';
import React, { useState } from 'react';

export const Search: React.FC<SearchProps> = ({
  variant = 'default',
  placeholder = 'Поиск',
  value = '',
  onChange,
  onSearch,
  className = '',
}) => {
  const [inputValue, setInputValue] = useState(value);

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
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch?.(inputValue);
    }
  };

  const handleSearchClick = () => {
    onSearch?.(inputValue);
  };

  return (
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
      />
    </div>
  );
};
