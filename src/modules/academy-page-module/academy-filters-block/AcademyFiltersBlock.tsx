import styles from './AcademyFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const AcademyFiltersBlock: React.FC = () => {
  return (
    <section className={styles.academyFiltersBlock}>
      <Container className={styles.container}>
        <div className={styles.header}>
          <Typography variant='section' className={styles.title}>
            Фильтры
          </Typography>
          <div className={styles.mobileFilterBar}>
            <AcademyFilterBar />
          </div>
        </div>
        <div className={styles.desktopFilterBar}>
          <AcademyFilterBar />
        </div>
      </Container>
    </section>
  );
};