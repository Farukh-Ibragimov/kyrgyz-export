import styles from './FilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { FILTERS } from '@shared/constants/consts';
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';

export const FilterBar: FC = () => {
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

  const renderFilters = () =>
    FILTERS.map((filter) => {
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
                <label key={opt.value}>
                  <input
                    type='checkbox'
                    checked={selected[filter.key]?.includes(opt.value) || false}
                    onChange={() => toggleOption(filter.key, opt.value)}
                  />
                  <Typography variant='microBody' color='black'>
                    {opt.label}
                  </Typography>
                </label>
              ))}
            </div>
          )}
        </div>
      );
    });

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

            <button className={styles.accept}>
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

              <button className={styles.accept} onClick={() => setIsMobileOpen(false)}>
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
