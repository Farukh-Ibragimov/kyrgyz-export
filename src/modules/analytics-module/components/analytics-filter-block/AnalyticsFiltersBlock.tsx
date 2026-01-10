import styles from './AnalyticsFiltersBlock.module.scss';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import React from 'react';

export const AnalyticsFiltersBlock: React.FC = () => {
  return (
    <section className={styles.analyticsFiltersBlock}>
      <div className={styles.container}>
        <h2 className={styles.title}>Фильтры</h2>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar />
        </div>
      </div>
    </section>
  );
};
