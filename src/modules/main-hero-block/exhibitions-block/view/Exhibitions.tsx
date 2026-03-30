import styles from './Exhibitions.module.scss';
import { paths } from '@shared/constants/consts';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { Typography } from '@shared/ui/typography/view/Typography';
import React from 'react';
import { useExhibitions } from '@hooks/useMission';

export const Exhibitions: React.FC = () => {
  const { data: exhibitions, isLoading, error } = useExhibitions();

  const handleDetailsClick = () => {
    window.location.href = '/exhibitions';
  };

  if (isLoading) {
    return <div>Loading exhibitions...</div>;
  }

  if (error || !exhibitions) {
    return <div>Error loading exhibitions</div>;
  }

  return (
    <section className={styles.exhibitions}>
      <Typography variant='h5' className={styles.title}>
        Ближайшие выставки и мероприятия
      </Typography>

      <div className={styles.exhibitionsCards}>
        {exhibitions.map((item) => (
          <EventCard
            key={item.id}
            imageUrl={item.images[0]?.image || '/images/default-exhibition.jpg'}
            date={item.date}
            title={item.title}
            duration={item.period}
            location={item.location}
            organizer={item.participants}
            description={item.description.replace(/<[^>]*>/g, '')}
            sector={item.sector}
            onDetailsClick={() => (window.location.href = `${paths.listExhibitions}/${item.id}`)}
          />
        ))}
      </div>

      <CustomButton
        onClick={handleDetailsClick}
        className={styles.detailsButton}
        variant='secondary'
        withArrows={false}
      >
        Подробнее
      </CustomButton>
    </section>
  );
};
