import styles from '../filter-bar/view/FilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';

interface MissionFilterBarProps {
  filtersData?: {
    sectors?: Array<{ id: number; name: string }>;
    countries?: Array<{ id: number; name: string }>;
    statuses?: Array<{ id: number; name: string }>;
    months?: Array<{ id: number; name: string }>;
    categories?: Array<{ id: number; name: string }>;
  };
  isLoading?: boolean;
}

export const MissionFilterBar: FC<MissionFilterBarProps> = ({ filtersData, isLoading }) => {
  const [open, setOpen] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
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
      const curr = prev[filterKey] || [];
      const updated = curr.includes(value) ? curr.filter((v) => v !== value) : [...curr, value];

      return { ...prev, [filterKey]: updated };
    });
  };

  const resetAll = () => setSelected({});

  const renderFilters = () => {
    if (isLoading || !filtersData) return <div>Loading filters...</div>;

    const filters = [
      { key: 'sectors', label: 'Сектор', options: filtersData.sectors || [] },
      { key: 'countries', label: 'Страны', options: filtersData.countries || [] },
      { key: 'statuses', label: 'Статус', options: filtersData.statuses || [] },
      { key: 'months', label: 'Месяцы', options: filtersData.months || [] },
      { key: 'categories', label: 'Категории', options: filtersData.categories || [] },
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
                <label key={opt.id} className={styles.optionItem}>
                  <input
                    type='checkbox'
                    checked={selected[filter.key]?.includes(opt.name) || false}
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
    <div className={styles.section}>
      <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
        <IconFilter />
      </button>

      <div className={styles.box} ref={containerRef}>
        {renderFilters()}

        <div className={styles.btns}>
          <button className={styles.resetBtn} onClick={resetAll}>
            <IconReset color='currentColor' />
            <span className={styles.resetText}>Сбросить</span>
          </button>

          <button
            className={styles.acceptButton}
            onClick={() => setIsMobileOpen(false)}
          >
            Применить
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className={styles.mobileOverlay}>
          <div className={styles.mobilePanel}>
            <div className={styles.mobileHeader}>
              <Typography variant={'textBlock'}>Фильтр</Typography>

              <button className={styles.closeBtn} onClick={() => setIsMobileOpen(false)}>
                <IconBurgerClose />
              </button>
            </div>

            <div className={styles.mobileFilters}>{renderFilters()}</div>

            <div className={styles.mobileActions}>
              <button className={styles.resetBtn} onClick={resetAll}>
                Сбросить
              </button>

              <button
                className={styles.acceptButton}
                onClick={() => setIsMobileOpen(false)}
              >
                Применить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
