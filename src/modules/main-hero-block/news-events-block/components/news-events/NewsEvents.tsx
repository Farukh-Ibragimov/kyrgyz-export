import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard'
import React from 'react'
import styles from './NewsEvents.module.scss'
import FirstNewImg from '../../assets/news1.jpg'
import SecondNewImg from '../../assets/news2.jpg'
import ThirdNewImg from '../../assets/news3.jpg'

export const NewsEvents: React.FC = () => {
  const handleDetailsClick = () => {
    // Переход на страницу всех новостей
    window.location.href = '/news'
    // Или: navigate('/news') 
  }

  return (
    <section className={styles.newsEvents}>
      <h2 className={styles.title}>Новости и события</h2>

      <div className={styles.cards}>
        <NewsEventCard
          imageUrl={FirstNewImg}
          imageAlt='Новость'
          date='09.09.25'
          title='Кыргызстан увеличил экспорт мёда на 35% за первое полугодие'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          sector='Отчеты'
        />
        <NewsEventCard
          imageUrl={SecondNewImg}
          imageAlt='Новость'
          date='09.09.25'
          title='Бизнес-форум «Made in Kyrgyzstan» пройдёт в Алматы'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          sector='Отчеты'
        />
        <NewsEventCard
          imageUrl={ThirdNewImg}
          imageAlt='Новость'
          date='09.09.25'
          title='Обучающий семинар по сертификации продукции состоится в Оше'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки. Здесь можно добавить немного деталей, чтобы описание стало полным и ровно 200.'
          sector='Отчеты'
        />
      </div>

      <CustomButton
        onClick={handleDetailsClick}
        className={styles.detailsButton}
        variant='secondary'
      >
        Подробнее
      </CustomButton>
    </section>
  )
}
