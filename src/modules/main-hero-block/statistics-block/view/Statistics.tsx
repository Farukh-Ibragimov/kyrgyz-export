import styles from './Statistics.module.scss'
import { StatisticsCard } from '@modules/main-hero-block/statistics-block/components/StatisticsCard'
import { paths } from '@shared/constants/consts'
import { Typography } from '@shared/ui'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'

export const Statistics: React.FC = () => {
  return (
    <section className={styles.statistics}>
      <Typography variant="h5" className={styles.title}>
        Статистика
      </Typography>

      <div className={styles.cards}>
        <StatisticsCard
          number="150+"
          title="Партнёрских компаний"
          description="Сформировали сеть проверенных компаний в ключевых отраслях и регионах. Это ускоряет поиск покупателей."
        />

        <StatisticsCard
          number="$1.2 млрд"
          title="Объём экспортных сделок"
          description="Комплексно наращиваем экспорт: помогаем находить спрос, оптимизировать логистику и финансирование."
        />

        <StatisticsCard
          number="25 лет"
          title="Опыт работы"
          description="Опираемся на реальный опыт проектов и отраслевую экспертизу."
        />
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