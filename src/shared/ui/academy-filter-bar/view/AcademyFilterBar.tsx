import styles from './AcademyFilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';
import { useExportAcademyFilters } from '@hooks/useExportAcademy';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

interface AcademyFilterBarProps {
  useFilters?: () => { data: any; isLoading: boolean };
  onApply?: (filters: Record<string, string>) => void;
}

export const AcademyFilterBar: FC<AcademyFilterBarProps> = ({ useFilters = useExportAcademyFilters, onApply }) => {
  const { data: filtersData, isLoading } = useFilters();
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
    if (onApply) {
      onApply(selected);
    }
    setIsMobileOpen(false);
  };

  const renderFilters = () => {
    if (isLoading || !filtersData) return <div>Loading filters...</div>;

    const filters = [
      { key: 'products', label: 'Продукты', options: filtersData.products },
      { key: 'countries', label: 'Страны', options: filtersData.countries },
      { key: 'years', label: 'Годы', options: filtersData.years },
    ];

    return filters.map((filter) => {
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
              {filter.options.map((opt: any) => (
                <label key={opt.id} className={styles.optionItem}>
                  <input
                    type='checkbox'
                    checked={selected[filter.key] === opt.name}
                    onChange={() => toggleOption(filter.key, opt.name)}
                  />
                  <Typography variant='microBody'>{opt.name}</Typography>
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
            onClick={applyFilters}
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
                onClick={applyFilters}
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
