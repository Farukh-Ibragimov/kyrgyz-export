import styles from './NewsEvents.module.scss'
import { paths } from '@shared/constants/consts'
import { Typography } from '@shared/ui'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard'
import React from 'react'

const data = [
  {
    date: '09.09.25',
    title: 'Кыргызстан увеличил экспорт мёда на 35% за первое полугодие',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Отчеты',
    imageUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1170',
    imageAlt: 'Новость',
  },
  {
    date: '09.09.25',
    title: 'Бизнес-форум «Made in Kyrgyzstan» пройдёт в Алматы',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Отчеты',
    imageUrl:
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1170',
    imageAlt: 'Новость',
  },
  {
    date: '09.09.25',
    title: 'Обучающий семинар по сертификации продукции состоится в Оше',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Отчеты',
    imageUrl:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1112',
    imageAlt: 'Новость',
  },
]

export const NewsEvents: React.FC = () => {
  return (
    <section className={styles.newsEvents}>
      <Typography variant="h5" className={styles.title}>
        Новости и события
      </Typography>

      <div className={styles.cards}>
        {data.map((item, index) => (
          <NewsEventCard
            key={index}
            imageUrl={item.imageUrl}
            imageAlt={item.imageAlt}
            date={item.date}
            title={item.title}
            description={item.description}
            sector={item.sector}
          />
        ))}
      </div>

      <CustomButton
        link={paths.news}
        className={styles.detailsButton}
        variant="secondary"
        withArrows={false}
      >
        Подробнее
      </CustomButton>
    </section>
  )
}