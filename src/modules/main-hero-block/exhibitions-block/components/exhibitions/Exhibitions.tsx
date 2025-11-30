import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard'
import React from 'react'
import styles from './Exhibitions.module.scss'
import FirstEventImg from '../../assets/event1.jpg'
import SecondEventImg from '../../assets/event2.jpg'
import ThirdEventImg from '../../assets/event3.jpg'

export const Exhibitions: React.FC = () => {
  const handleDetailsClick = () => {
    window.location.href = '/exhibitions'
  }

  return (
    <section className={styles.exhibitions}>
      <h2 className={styles.title}>Ближайшие выставки и мероприятия</h2>

      <div className={styles.cards}>
        <EventCard
          imageUrl={FirstEventImg}
          date="09.09.25"
          title="Заголовок мероприятия и выставки (до 120 символов)"
          duration="07.07.2025 - 09.07.2025"
          location="Город 7, Страна 0 Город 7, Страна 0"
          organizer="Организатор мероприятия 7 (до 150 символов)"
          description="Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки."
          sector="Сектор"
          onDetailsClick={() => window.open('/exhibitions')}
        />
        <EventCard
          imageUrl={SecondEventImg}
          date="09.09.25"
          title="Заголовок мероприятия и выставки (до 120 символов)"
          duration="07.07.2025 - 09.07.2025"
          location="Город 7, Страна 0 Город 7, Страна 0"
          organizer="Организатор мероприятия 7 (до 150 символов)"
          description="Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки."
          sector="Сектор"
          onDetailsClick={() => window.open('/exhibitions')}
        />
        <EventCard
          imageUrl={ThirdEventImg}
          date="09.09.25"
          title="Заголовок мероприятия и выставки (до 120 символов)"
          duration="07.07.2025 - 09.07.2025"
          location="Город 7, Страна 0 Город 7, Страна 0"
          organizer="Организатор мероприятия 7 (до 150 символов)"
          description="Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки."
          sector="Сектор"
          onDetailsClick={() => window.open('/exhibitions')}
        />
      </div>

      <CustomButton
        onClick={handleDetailsClick}
        className={styles.detailsButton}
        variant="secondary"
      >
        Подробнее
      </CustomButton>
    </section>
  )
}
