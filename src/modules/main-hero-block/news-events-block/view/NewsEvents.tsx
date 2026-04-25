import styles from './NewsEvents.module.scss';
import { paths } from '@shared/constants/consts';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import React, { useMemo, memo } from 'react';
import { useNews } from '@hooks/useNews';
import { useNavigate } from 'react-router-dom';

const NewsEventsContent = memo(({ newsData }: { newsData: any }) => {
  const transformedNews = useMemo(
    () =>
      newsData.results.map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        fullDesc: item.description,
        date: item.date,
        images: [{ image: resolveImageUrl(item.images[0]?.image) }],
        category: 'announcements' as const,
        sector: item.category,
      })),
    [newsData.results]
  );

  return (
    <>
      <Typography variant='h5' className={styles.title}>
        Новости и события
      </Typography>

      <div className={styles.cards}>
        {transformedNews.slice(0, 3).map((item) => (
          <NewsEventCard
            key={item.id}
            id={item.id}
            imageUrl={item.images[0]?.image}
            imageAlt={item.title}
            date={item.date}
            title={item.title}
            description={item.description.replace(/<[^>]*>/g, '')}
            sector={item.category}
          />
        ))}
      </div>
    </>
  );
});

NewsEventsContent.displayName = 'NewsEventsContent';

export const NewsEvents: React.FC = () => {
  const { data: newsData, isLoading, error } = useNews();
  const navigate = useNavigate();

  if (isLoading) {
    return <div>Loading news...</div>;
  }

  if (error || !newsData) {
    return <div>Error loading news</div>;
  }

  const handleDetailsClick = () => {
    navigate(paths.news);
  };

  return (
    <section className={styles.newsEvents}>
      <NewsEventsContent newsData={newsData} />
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
