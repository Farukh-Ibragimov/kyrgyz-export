import styles from './AcademyFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';

interface AcademyFiltersBlockProps {
  onApply?: (filters: Record<string, string>) => void;
}

export const AcademyFiltersBlock: FC<AcademyFiltersBlockProps> = ({ onApply }) => {
  return (
    <section className={styles.academyFiltersBlock}>
      <Container className={styles.container}>
        <div className={styles.header}>
          <Typography variant='section' className={styles.title}>
            Фильтры
          </Typography>
          <div className={styles.mobileFilterBar}>
            <AcademyFilterBar onApply={onApply} />
          </div>
        </div>
        <div className={styles.desktopFilterBar}>
          <AcademyFilterBar onApply={onApply} />
        </div>
      </Container>
    </section>
  );
};
