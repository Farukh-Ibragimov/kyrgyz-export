import styles from './Statistics.module.scss'
import { StatisticsCard } from '@modules/main-hero-block/statistics-block/components/StatisticsCard'
import { paths } from '@shared/constants/consts'
import { Typography } from '@shared/ui'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import { useStatistics } from '@shared/hooks/useMainPageData'

export const Statistics: React.FC = () => {
  const { data: statistics, isLoading, error } = useStatistics();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !statistics) {
    return <div>Error loading statistics</div>;
  }

  // Sort by order field
  const sortedStatistics = statistics.sort((a, b) => a.order - b.order);

  
  return (
    <section className={styles.statistics}>
      <Typography variant="h5" className={styles.title}>
        Статистика
      </Typography>

      <div className={styles.cards}>
        {sortedStatistics.map((stat) => (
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
        variant="secondary"
        withArrows={false}
      >
        Подробнее
      </CustomButton>
    </section>
  )
}