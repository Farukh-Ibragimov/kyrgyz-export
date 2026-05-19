import styles from './AcademyFiltersBlock.module.scss';
import { Typography } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';

interface AcademyFiltersBlockProps {
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AcademyFiltersBlock: FC<AcademyFiltersBlockProps> = ({
  selected,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  return (
    <section className={styles.academyFiltersBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Фильтры
        </Typography>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar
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