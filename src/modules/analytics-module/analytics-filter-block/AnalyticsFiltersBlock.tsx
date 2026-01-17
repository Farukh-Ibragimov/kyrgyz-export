import styles from './AnalyticsFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const AnalyticsFiltersBlock: React.FC = () => {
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
