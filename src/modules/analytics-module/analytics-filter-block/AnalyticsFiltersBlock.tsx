import styles from './AnalyticsFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useAnalyticsFilters } from '@shared/hooks/useMainPageData';

export const AnalyticsFiltersBlock: FC = () => {
  const { data: analyticsFilters, isLoading, error } = useAnalyticsFilters();

  if (isLoading) {
    return <div>Loading filters...</div>;
  }

  if (error || !analyticsFilters) {
    return <div>Error loading filters</div>;
  }

  return (
    <section className={styles.analyticsFiltersBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Фильтры
        </Typography>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar />
        </div>
      </Container>
    </section>
  );
};
