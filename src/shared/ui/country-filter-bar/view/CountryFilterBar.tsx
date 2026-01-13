import styles from './CountryFilterBar.module.scss';
import { CountryFilterBarProps } from '../types/types';
import SearchIcon from '@shared/assets/icons/search.svg';
import { Field } from '@shared/ui/field/view/Field';
import { Typography } from '@shared/ui/typography/view/Typography';
import React, { useState } from 'react';

export const CountryFilterBar: React.FC<CountryFilterBarProps> = ({
  countries = [],
  selectedCountries = [],
  onCountryChange,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const handleCountryToggle = (countryId: string, isChecked: boolean) => {
    const updatedSelected = isChecked
      ? [...selectedCountries, countryId]
      : selectedCountries.filter((id) => id !== countryId);
    onCountryChange(updatedSelected);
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
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <Field
                key={country.id}
                label={country.name}
                checked={selectedCountries.includes(country.id)}
                onChange={(isChecked) => handleCountryToggle(country.id, isChecked)}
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
