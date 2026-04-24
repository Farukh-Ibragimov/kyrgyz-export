import styles from './FilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';

interface FilterBarProps {
  filtersData?: {
    sectors?: Array<{ id: number; name: string }>;
    countries?: Array<{ id: number; name: string }>;
    statuses?: Array<{ id: number; name: string }>;
    months?: Array<{ id: number; name: string }>;
    categories?: Array<{ id: number; name: string }>;
  };
  isLoading?: boolean;
  onApply?: (filters: Record<string, string>) => void;
}

export const FilterBar: FC<FilterBarProps> = ({ filtersData, isLoading, onApply }) => {
  const [open, setOpen] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  useOutsideClick(containerRef, () => {
    setOpen(null);
  });

  const toggleFilter = (key: string) => {
    setOpen((prev) => (prev === key ? null : key));
  };

  const toggleOption = (filterKey: string, value: string) => {
    setSelected((prev) => {
      // Для одиночного выбора: если выбрано то же самое - снимаем выбор, иначе выбираем новое
      const current = prev[filterKey];
      const updated = current === value ? '' : value;

      return { ...prev, [filterKey]: updated };
    });
  };

  const resetAll = () => setSelected({});

  const applyFilters = () => {
    console.log('FilterBar - applyFilters called with selected:', selected);
    if (onApply) {
      onApply(selected);
    }
    setIsMobileOpen(false);
  };

  const renderFilters = () => {
    if (isLoading || !filtersData) return <div>Loading filters...</div>;

    const filters = [
      { key: 'sectors', label: 'Сектор', options: filtersData.sectors || [] },
      { key: 'countries', label: 'Страны', options: filtersData.countries || [] },
      { key: 'statuses', label: 'Статус', options: filtersData.statuses || [] },
      { key: 'months', label: 'Месяцы', options: filtersData.months || [] },
    ];

    return filters.map((filter) => {
      const isOpen = open === filter.key;

      return (
        <div key={filter.key} className={styles.elementBlock}>
          <button onClick={() => toggleFilter(filter.key)} className={styles.element}>
            <Typography variant='btn' color='black'>
              {filter.label}
            </Typography>
            <IconArrowDown color='#060606' />
          </button>

          {isOpen && (
            <div className={styles.opened}>
              {filter.options.map((opt) => (
                <label key={opt.id}>
                  <input
                    type='checkbox'
                    checked={selected[filter.key] === opt.name}
                    onChange={() => toggleOption(filter.key, opt.name)}
                  />
                  <Typography variant='microBody' color='black'>
                    {opt.name}
                  </Typography>
                </label>
              ))}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <MultiContainer className={styles.section}>
      <Typography variant='section' color='black' className={styles.title}>
        Фильтры
      </Typography>

      <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
        <IconFilter />
      </button>

      <div ref={containerRef} className={styles.container}>
        <div className={styles.box}>
          <div className={styles.boxLeft}>{renderFilters()}</div>

          <div className={styles.btns}>
            <button onClick={resetAll} className={styles.resetBtn}>
              <IconReset />
              <Typography variant='body' color='primary'>
                Сбросить
              </Typography>
            </button>

            <button className={styles.accept} onClick={applyFilters}>
              <Typography variant='body' color='white'>
                Применить
              </Typography>
            </button>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobilePanel}>
            <div className={styles.mobileHeader}>
              <Typography variant='section' color='black'>
                Фильтры
              </Typography>

              <button className={styles.closeBtn} onClick={() => setIsMobileOpen(false)}>
                <IconBurgerClose />
              </button>
            </div>

            <div className={styles.mobileFilters}>{renderFilters()}</div>

            <div className={styles.mobileActions}>
              <button onClick={resetAll} className={styles.resetBtn}>
                <IconReset />
                <Typography variant='body' color='primary'>
                  Сбросить
                </Typography>
              </button>

              <button className={styles.accept} onClick={applyFilters}>
                <Typography variant='body' color='white'>
                  Применить
                </Typography>
              </button>
            </div>
          </div>
        </div>
      )}
    </MultiContainer>
  );
};
