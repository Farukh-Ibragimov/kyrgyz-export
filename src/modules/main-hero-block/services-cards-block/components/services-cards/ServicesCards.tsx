import { ServiceCard } from '@shared/ui/cards/serviceCard/view/ServiceCard'
import React from 'react'
import FirstIcon from '../../assets/service-icon1.svg'
import SecondIcon from '../../assets/service-icon2.svg'
import styles from './ServicesCards.module.scss'

export const ServicesCards: React.FC = () => {
  return (
    <section className={styles.services}>
      <div className={styles.container}>
        <ServiceCard
          title='Помощь экспортерам'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={FirstIcon}
        />
        <ServiceCard
          title='Аналитика'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={SecondIcon}
        />
        <ServiceCard
          title='Сертификация'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
        />
      </div>
    </section>
  )
}
