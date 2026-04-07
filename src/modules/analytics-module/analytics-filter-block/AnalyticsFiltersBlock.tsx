import styles from './AnalyticsFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

export const AnalyticsFiltersBlock: FC = () => {
  return (
    <section className={styles.analyticsFiltersBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Фильтры
        </Typography>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar useFilters={useAnalyticsFilters} />
        </div>
      </Container>
    </section>
  );
};
