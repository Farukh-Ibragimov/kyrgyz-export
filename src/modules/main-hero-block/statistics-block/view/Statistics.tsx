import styles from './Statistics.module.scss';
import { StatisticsCard } from '@modules/main-hero-block/statistics-block/components/StatisticsCard';
import { paths } from '@shared/constants/consts';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React, { useMemo, memo } from 'react';
import { useStatistics } from '@hooks/useMainPage';
import type { CompanyStatistic } from '../../../../types/api';

const StatisticsContent = memo(({ statistics }: { statistics: CompanyStatistic[] }) => {
  const displayedStatistics = useMemo(() => {
    const sorted = [...statistics].sort(
      (a: CompanyStatistic, b: CompanyStatistic) => a.order - b.order,
    );
    return sorted.slice(-3);
  }, [statistics]);

  return (
    <>
      <Typography variant='h5' className={styles.title}>
        Статистика
      </Typography>

      <div className={styles.cards}>
        {displayedStatistics.map((stat: CompanyStatistic) => (
          <StatisticsCard
            key={stat.id}
            number={stat.value}
            title={stat.title}
            description={stat.description.replace(/<[^>]*>/g, '')}
          />
        ))}
      </div>

      <CustomButton
        link={paths.statistics}
        className={styles.detailsButton}
        variant='secondary'
        withArrows={false}
      >
        Подробнее
      </CustomButton>
    </>
  );
});

StatisticsContent.displayName = 'StatisticsContent';

export const Statistics: React.FC = () => {
  const { data: statistics, isLoading, error } = useStatistics();

  if (isLoading) {
    return null;
  }

  if (error || !statistics) {
    return null;
  }

  return (
    <section className={styles.statistics}>
      <StatisticsContent statistics={statistics} />
    </section>
  );
};