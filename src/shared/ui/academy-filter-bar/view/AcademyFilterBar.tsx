import styles from './AcademyFilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { ACADEMY_FILTERS } from '@shared/constants/consts';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';

export const AcademyFilterBar: FC = () => {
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
    ACADEMY_FILTERS.map((filter) => {
      const isOpen = open === filter.key;

      return (
        <div key={filter.key} className={styles.elementBlock}>
          <button onClick={() => toggleFilter(filter.key)} className={styles.element}>
            <Typography variant='btn' color='text2'>
              {filter.label}
            </Typography>
            <IconArrowDown color='#060606' />
          </button>

          {isOpen && (
            <div className={styles.opened}>
              {filter.options.map((opt) => (
                <label key={opt.value} className={styles.optionItem}>
                  <input
                    type='checkbox'
                    checked={selected[filter.key]?.includes(opt.value) || false}
                    onChange={() => toggleOption(filter.key, opt.value)}
                  />
                  <Typography variant='microBody'>{opt.label}</Typography>
                </label>
              ))}
            </div>
          )}
        </div>
      );
    });

  return (
    <div className={styles.section}>
      <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
        <IconFilter />
      </button>

      <div className={styles.box} ref={containerRef}>
        {renderFilters()}

        <div className={styles.btns}>
          <CustomButton
            variant='text'
            onClick={resetAll}
            className={styles.resetBtn}
            withArrows={false}
          >
            <IconReset color='currentColor' />
            <span className={styles.resetText}>Сбросить</span>
          </CustomButton>

          <CustomButton
            color='blue'
            variant='primary'
            size='md'
            className={styles.acceptButton}
            withArrows={false}
          >
            Применить
          </CustomButton>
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
              <CustomButton variant='text' onClick={resetAll} withArrows={false}>
                Сбросить
              </CustomButton>

              <CustomButton
                color='blue'
                variant='primary'
                onClick={() => setIsMobileOpen(false)}
                withArrows={false}
              >
                Применить
              </CustomButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
