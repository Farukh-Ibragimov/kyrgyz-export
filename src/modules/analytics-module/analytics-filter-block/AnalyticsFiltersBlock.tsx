import styles from './AnalyticsFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

interface AnalyticsFiltersBlockProps {
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AnalyticsFiltersBlock: FC<AnalyticsFiltersBlockProps> = ({
  selected,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  return (
    <section className={styles.analyticsFiltersBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Фильтры
        </Typography>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar
            useFilters={useAnalyticsFilters}
            selected={selected}
            onSelectedChange={onSelectedChange}
            onApply={onApply}
            onReset={onReset}
          />
        </div>
      </Container>
    </section>
  );
};