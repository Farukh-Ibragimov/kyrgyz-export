import styles from './AcademyFilterBar.module.scss';
import { useOutsideClick } from '@hooks/useOutsideClick';
import { IconArrowDown, IconReset } from '@shared/assets/icons/Icons';
import { IconBurgerClose, IconFilter } from '@shared/assets/icons';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, useRef, useState } from 'react';
import { useExportAcademyFilters } from '@hooks/useExportAcademy';

interface AcademyFilterBarProps {
  useFilters?: () => { data: any; isLoading: boolean };
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AcademyFilterBar: FC<AcademyFilterBarProps> = ({
  useFilters = useExportAcademyFilters,
  selected: selectedProp,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  const { data: filtersData, isLoading } = useFilters();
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

  // ref на корневой div, не на .box — чтобы охватывать всё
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
      { key: 'products', label: 'Продукты', options: filtersData.products },
      { key: 'countries', label: 'Страны', options: filtersData.countries },
      { key: 'years', label: 'Годы', options: filtersData.years },
    ];

    return filters.map((filter) => {
      const isOpen = open === filter.key;
      const selectedValues = selected[filter.key] || [];

      return (
        <div key={filter.key} className={styles.elementBlock}>
          <button onClick={() => toggleFilter(filter.key)} className={styles.element}>
            <Typography variant='btn' color='text2'>
              {filter.label}
            </Typography>
            <IconArrowDown color='#060606' />
          </button>

          {isOpen && (
            <div
              className={styles.opened}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {filter.options.map((opt: any) => (
                <label key={opt.id} className={styles.optionItem}>
                  <input
                    type='checkbox'
                    checked={selectedValues.includes(opt.name)}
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
    <div className={styles.section} ref={rootRef}>
      <button className={styles.mobileToggle} onClick={() => setIsMobileOpen(true)}>
        <IconFilter />
      </button>

      <div className={styles.box}>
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