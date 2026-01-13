import styles from './SearchFilterBar.module.scss';
import { SearchFilterBarProps } from '../types/types';
import SearchIcon from '@shared/assets/icons/search.svg';
import { Field } from '@shared/ui/field/view/Field';
import { Typography } from '@shared/ui/typography/view/Typography';
import React, { useState } from 'react';

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  data = [],
  selected = [],
  onSearchChange,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const handleCountryToggle = (selectedId: string, isChecked: boolean) => {
    const updatedSelected = isChecked
      ? [...selected, selectedId]
      : selected.filter((id: string) => id !== selectedId);
    onSearchChange(updatedSelected);
  };

  return (
    <div className={`${styles.countryFilterBar} ${className}`}>
      <Typography variant='h1' color='black' weight='medium' className={styles.title}>
        Фильтр
      </Typography>

      <div className={styles.searchBox}>
        <div className={styles.searchContainer}>
          <div className={styles.searchWrapper}>
            <img src={SearchIcon} alt='Search' className={styles.searchIcon} />
            <input
              type='text'
              className={styles.input}
              placeholder='Поиск'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.countriesList}>
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <Field
                key={item.id}
                label={item.name}
                checked={selected.includes(item.value)}
                onChange={(isChecked) => handleCountryToggle(item.value, isChecked)}
                className={styles.countryField}
              />
            ))
          ) : (
            <div className={styles.noResults}>Страны не найдены</div>
          )}
        </div>
      </div>
    </div>
  );
};
