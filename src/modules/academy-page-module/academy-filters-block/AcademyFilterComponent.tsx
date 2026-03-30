import styles from './AcademyFilterComponent.module.scss';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { FC, useState } from 'react';
import { ExportAcademyFilters } from '@shared/api/mainApi';

interface AcademyFilterComponentProps {
  filters: ExportAcademyFilters;
  onFiltersChange: (filters: {
    product?: number;
    country?: number;
    year?: number;
    category?: number;
  }) => void;
}

export const AcademyFilterComponent: FC<AcademyFilterComponentProps> = ({
  filters,
  onFiltersChange,
}) => {
  const [activeFilters, setActiveFilters] = useState({
    product: undefined as number | undefined,
    country: undefined as number | undefined,
    year: undefined as number | undefined,
    category: undefined as number | undefined,
  });

  const handleFilterChange = (
    filterType: keyof typeof activeFilters,
    value: number | undefined,
  ) => {
    const newFilters = { ...activeFilters, [filterType]: value };
    setActiveFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      product: undefined,
      country: undefined,
      year: undefined,
      category: undefined,
    };
    setActiveFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const hasActiveFilters = Object.values(activeFilters).some((value) => value !== undefined);

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterSection}>
        <Typography variant='body' weight='semiBold' className={styles.filterTitle}>
          Продукты
        </Typography>
        <div className={styles.filterOptions}>
          <CustomButton
            variant={activeFilters.product === undefined ? 'primary' : 'secondary'}
            color={activeFilters.product === undefined ? 'blue' : 'grey'}
            className={styles.filterButton}
            onClick={() => handleFilterChange('product', undefined)}
          >
            Все
          </CustomButton>
          {filters.products.map((product) => (
            <CustomButton
              key={product.id}
              variant={activeFilters.product === product.id ? 'primary' : 'secondary'}
              color={activeFilters.product === product.id ? 'blue' : 'grey'}
              className={styles.filterButton}
              onClick={() => handleFilterChange('product', product.id)}
            >
              {product.name}
            </CustomButton>
          ))}
        </div>
      </div>

      <div className={styles.filterSection}>
        <Typography variant='body' weight='semiBold' className={styles.filterTitle}>
          Страны
        </Typography>
        <div className={styles.filterOptions}>
          <CustomButton
            variant={activeFilters.country === undefined ? 'primary' : 'secondary'}
            color={activeFilters.country === undefined ? 'blue' : 'grey'}
            className={styles.filterButton}
            onClick={() => handleFilterChange('country', undefined)}
          >
            Все
          </CustomButton>
          {filters.countries.map((country) => (
            <CustomButton
              key={country.id}
              variant={activeFilters.country === country.id ? 'primary' : 'secondary'}
              color={activeFilters.country === country.id ? 'blue' : 'grey'}
              className={styles.filterButton}
              onClick={() => handleFilterChange('country', country.id)}
            >
              {country.name}
            </CustomButton>
          ))}
        </div>
      </div>

      <div className={styles.filterSection}>
        <Typography variant='body' weight='semiBold' className={styles.filterTitle}>
          Годы
        </Typography>
        <div className={styles.filterOptions}>
          <CustomButton
            variant={activeFilters.year === undefined ? 'primary' : 'secondary'}
            color={activeFilters.year === undefined ? 'blue' : 'grey'}
            className={styles.filterButton}
            onClick={() => handleFilterChange('year', undefined)}
          >
            Все
          </CustomButton>
          {filters.years.map((year) => (
            <CustomButton
              key={year.id}
              variant={activeFilters.year === year.id ? 'primary' : 'secondary'}
              color={activeFilters.year === year.id ? 'blue' : 'grey'}
              className={styles.filterButton}
              onClick={() => handleFilterChange('year', year.id)}
            >
              {year.name}
            </CustomButton>
          ))}
        </div>
      </div>

      <div className={styles.filterSection}>
        <Typography variant='body' weight='semiBold' className={styles.filterTitle}>
          Категории
        </Typography>
        <div className={styles.filterOptions}>
          <CustomButton
            variant={activeFilters.category === undefined ? 'primary' : 'secondary'}
            color={activeFilters.category === undefined ? 'blue' : 'grey'}
            className={styles.filterButton}
            onClick={() => handleFilterChange('category', undefined)}
          >
            Все
          </CustomButton>
          {filters.categories.map((category) => (
            <CustomButton
              key={category.id}
              variant={activeFilters.category === category.id ? 'primary' : 'secondary'}
              color={activeFilters.category === category.id ? 'blue' : 'grey'}
              className={styles.filterButton}
              onClick={() => handleFilterChange('category', category.id)}
            >
              {category.name}
            </CustomButton>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className={styles.resetSection}>
          <CustomButton
            variant='secondary'
            color='orange'
            className={styles.resetButton}
            onClick={handleReset}
          >
            Сбросить фильтры
          </CustomButton>
        </div>
      )}
    </div>
  );
};
