import styles from './AcademyFilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { ACADEMY_FILTERS } from '@shared/constants/consts';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';

export const AcademyFilterBar: FC = () => {
  const [open, setOpen] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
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
  // const applyFilters = () => {
  //   console.log('Применены фильтры:', selected);
  // };

  return (
    <div className={styles.section}>
      <div className={styles.box} ref={containerRef}>
        {ACADEMY_FILTERS.map((filter) => {
          const isOpen = open === filter.key;

          return (
            <div key={filter.key} className={styles.elementBlock}>
              <button onClick={() => toggleFilter(filter.key)} className={styles.element}>
                <Typography variant='btn' color='text2' className={styles.filterLabel}>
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

                      <Typography variant='microBody' className={styles.optionLabel}>
                        {opt.label}
                      </Typography>
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className={styles.btns}>
          <CustomButton variant='text' onClick={resetAll} className={styles.resetBtn} withArrows={false}>
            <IconReset color='currentColor' />
            <span className={styles.resetText}>Сбросить</span>
          </CustomButton>

          <CustomButton
            color='blue'
            variant='primary'
            size='md'
            // onClick={applyFilters}
            className={styles.acceptButton}
            withArrows={false}
          >
            Применить
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
