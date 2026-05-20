import styles from './Exhibitions.module.scss';
import { paths } from '@shared/constants/consts';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { Typography } from '@shared/ui/typography/view/Typography';
import React, { memo, useMemo } from 'react';
import { useExhibitions } from '@hooks/useMission';

const ExhibitionsContent = memo(({ exhibitions }: { exhibitions: any[] }) => {
  const displayedExhibitions = useMemo(() => {
    const sorted = [...exhibitions].sort((a: any, b: any) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateB - dateA;
    });
    return sorted.slice(0, 3);
  }, [exhibitions]);

  return (
    <>
      <Typography variant='h5' className={styles.title}>
        Ближайшие выставки и мероприятия
      </Typography>

      <div className={styles.exhibitionsCards}>
        {displayedExhibitions.map((item) => (
          <EventCard
            key={item.id}
            imageUrl={resolveImageUrl(item.images[0]?.image)}
            date={item.date}
            title={item.title}
            duration={item.period}
            location={item.location}
            organizer={item.participants}
            description={item.description.replace(/<[^>]*>/g, '')}
            sector={item.sector}
            card_category={item.category || 'exhibition'}
            onDetailsClick={() => (window.location.href = `${paths.listExhibitions}/${item.id}`)}
          />
        ))}
      </div>
    </>
  );
});

ExhibitionsContent.displayName = 'ExhibitionsContent';

export const Exhibitions: React.FC = () => {
  const { data: exhibitions, isLoading, error } = useExhibitions();

  const handleDetailsClick = () => {
    window.location.href = '/exhibitions';
  };

  if (isLoading) {
    return null;
  }

  if (error || !exhibitions) {
    return null;
  }

  return (
    <section className={styles.exhibitions}>
      <ExhibitionsContent exhibitions={exhibitions || []} />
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