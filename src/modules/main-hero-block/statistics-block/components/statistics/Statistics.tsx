import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { StatisticsCard } from '@shared/ui/cards/statisticsCard/view/StatisticsCard'
import React from 'react'
import styles from './Statistics.module.scss'
import MessageIcon from '../../assets/fluent_chat-24-regular.svg'

export const Statistics: React.FC = () => {
  const handleDetailsClick = () => {
    // Переход на другую страницу
    window.location.href = '/statistics' // или  react-router
    // Или navigate('/statistics')
  }

  const handleMessageClick = () => {
    window.open('https://export.gov.kg/ky', '_blank')
  }
  return (
    <section className={styles.statistics}>
      <h2 className={styles.title}>Статистика</h2>

      <div className={styles.cards}>
        <StatisticsCard
          number="150+"
          title="Партнёрских компаний"
          description="Сформировали сеть проверенных компаний в ключевых отраслях и регионах. Это ускоряет поиск покупателей."
        />
        <StatisticsCard
          number="$1.2 млрд"
          title="Объём экспортных сделок"
          description="Комплексно наращиваем экспорт: помогаем находить спрос, оптимизировать логистику 
и финансирование, готовим до..."
        />
        <StatisticsCard
          number="25 лет"
          title="Опыт работы"
          description="Опираемся на реальный опыт проектов 
и отраслевую экспертизу: делимся лучшими практиками, помогаем..."
        />
      </div>

      <CustomButton
        onClick={handleDetailsClick}
        className={styles.detailsButton}
        variant="secondary"
      >
        Подробнее
      </CustomButton>
      <img
        src={MessageIcon}
        alt="Перейти на сайт"
        className={styles.messageIcon}
        onClick={handleMessageClick}
      />
    </section>
  )
}
