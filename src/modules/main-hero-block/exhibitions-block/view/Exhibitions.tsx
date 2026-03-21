import styles from './Exhibitions.module.scss';
import { paths } from '@shared/constants/consts';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui/typography/view/Typography';
import React from 'react';

const data = [
  {
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    imageUrl:
      'https://images.unsplash.com/photo-1632383380175-812d44ec112b?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    imageUrl:
      'https://images.unsplash.com/photo-1711390811937-1b061eaf28ea?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    date: '09.09.25',
    title: 'Заголовок мероприятия и выставки (до 120 символов)',
    duration: '07.07.2025 - 09.07.2025',
    location: 'Город 7, Страна 0 Город 7, Страна 0',
    organizer: 'Организатор мероприятия 7 (до 150 символов)',
    description:
      'Краткое описание новости (до 200 символов). Пример текста, дающий пользователю понимание содержания карточки.',
    sector: 'Сектор',
    imageUrl:
      'https://images.unsplash.com/photo-1711390811443-ae5a33144f7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];

export const Exhibitions: React.FC = () => {
  const handleDetailsClick = () => {
    window.location.href = '/exhibitions'
  }

  return (
    <section className={styles.exhibitions}>
      {/* <Container> */}
        <Typography variant="h5" className={styles.title}>
          Ближайшие выставки и мероприятия
        </Typography>

        <div className={styles.cards}>
          {data.map((item, index) => (
            <EventCard
              key={index}
              imageUrl={item.imageUrl}
              date={item.date}
              title={item.title}
              duration={item.duration}
              location={item.location}
              organizer={item.organizer}
              description={item.description}
              sector={item.sector}
              onDetailsClick={() => window.open(paths.listExhibitions)}
            />
          ))}
        </div>

        <CustomButton
          onClick={handleDetailsClick}
          className={styles.detailsButton}
          variant="secondary"
          withArrows={false}
        >
          Подробнее
        </CustomButton>
      {/* </Container> */}
    </section>
  )
}