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
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const FilterBar: FC<FilterBarProps> = ({
  filtersData,
  isLoading,
  selected: selectedProp,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  const [open, setOpen] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [internalSelected, setInternalSelected] = useState<Record<string, string[]>>({});
  const selected = selectedProp ?? internalSelected;

  const updateSelected = (next: Record<string, string[]>) => {
    if (onSelectedChange) {
      onSelectedChange(next);
    } else {
      setInternalSelected(next);
    }
  };

  const rootRef = useRef<HTMLDivElement>(null);

  useOutsideClick(rootRef, () => {
    setOpen(null);
  });

  const toggleFilter = (key: string) => {
    setOpen((prev) => (prev === key ? null : key));
  };

  const toggleOption = (filterKey: string, value: string) => {
    const current = selected[filterKey] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateSelected({ ...selected, [filterKey]: updated });
  };

  const resetAll = () => {
    updateSelected({});
    if (onReset) onReset();
  };

  const applyFilters = () => {
    if (onApply) onApply(selected);
    setIsMobileOpen(false);
  };

  const renderFilters = () => {
    if (isLoading || !filtersData) return <div className={styles.skeletonFilter} />;

    const filters = [
      { key: 'sectors', label: 'Сектор', options: filtersData.sectors || [] },
      { key: 'countries', label: 'Страны', options: filtersData.countries || [] },
      { key: 'statuses', label: 'Статус', options: filtersData.statuses || [] },
      { key: 'months', label: 'Месяцы', options: filtersData.months || [] },
    ];

    return filters.map((filter) => {
      const isOpen = open === filter.key;
      const selectedValues = selected[filter.key] || [];

      return (
        <div key={filter.key} className={styles.elementBlock}>
          <button onClick={() => toggleFilter(filter.key)} className={styles.element}>
            <Typography variant='btn' color='black'>
              {filter.label}
            </Typography>
            <IconArrowDown color='#060606' />
          </button>

          {isOpen && (
            <div
              className={styles.opened}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {filter.options.map((opt) => (
                <label key={opt.id}>
                  <input
                    type='checkbox'
                    checked={selectedValues.includes(opt.name)}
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
    <div ref={rootRef}>
      <MultiContainer className={styles.section}>
        <Typography variant='section' color='black' className={styles.title}>
          Фильтры
        </Typography>

        <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
          <IconFilter />
        </button>

        <div className={styles.container}>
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
    </div>
  );
};