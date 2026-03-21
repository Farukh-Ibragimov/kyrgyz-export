import styles from './SearchFilterBar.module.scss';
import { SearchFilterBarProps } from '../types/types';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { Field } from '@shared/ui/field/view/Field';
import { Typography } from '@shared/ui/typography/view/Typography';
import React, { useState, useEffect } from 'react';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import SearchIcon from '@shared/assets/icons/search.svg';

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  data = [],
  selected = [],
  onSearchChange,
  className = '',
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Manage body scroll when mobile modal is open/closed
  useEffect(() => {
    if (isMobileOpen) {
      document.body.classList.add('mobile-filter-open');
    } else {
      document.body.classList.remove('mobile-filter-open');
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove('mobile-filter-open');
    };
  }, [isMobileOpen]);
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const handleCountryToggle = (selectedId: string, isChecked: boolean) => {
    const updatedSelected = isChecked
      ? [...selected, selectedId]
      : selected.filter((id: string) => id !== selectedId);
    onSearchChange(updatedSelected);
  };
  const handleReset = () => {
    onSearchChange([]);
  };
  const handleApply = () => {
    setIsMobileOpen(false);
  };
  const renderMobileContent = () => (
    <>
      <div className={styles.mobileCountriesList}>
        {filteredData.length > 0 ? (
          filteredData.map((item) => (
            <Field
              key={item.id}
              label={item.name}
              checked={selected.includes(item.value)}
              onChange={(isChecked) => handleCountryToggle(item.value, isChecked)}
              className={styles.mobileCountryField}
            />
          ))
        ) : (
          <div className={styles.mobileNoResults}>Страны не найдены</div>
        )}
      </div>
    </>
  );
  const renderDesktopContent = () => (
    <>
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
    </>
  );

  return (
    <>
      <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
        <IconFilter />
      </button>
      <div className={`${styles.countryFilterBar} ${className}`}>{renderDesktopContent()}</div>
      {isMobileOpen && (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobilePanel}>
            <div className={styles.mobileHeader}>
              <Typography variant={'textBlock'} className={styles.mobileTitle}>
                Фильтр
              </Typography>
              <button className={styles.closeBtn} onClick={() => setIsMobileOpen(false)}>
                <IconBurgerClose />
              </button>
            </div>
            <div className={styles.mobileContent}>{renderMobileContent()}</div>
            <div className={styles.mobileActions}>
              <CustomButton
                color='blue'
                variant='text'
                onClick={handleReset}
                withArrows={false}
                className={styles.resetBtn}
              >
                Сбросить
              </CustomButton>
              <CustomButton
                color='blue'
                variant='primary'
                onClick={handleApply}
                withArrows={false}
                className={styles.applyBtn}
              >
                Применить
              </CustomButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
