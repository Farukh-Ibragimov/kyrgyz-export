import styles from './ReviewsBlock.module.scss';
import { Typography } from '@shared/ui';
import { ReviewsCard } from '@shared/ui/cards/reviewsCard/view/ReviewsCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { useReviews } from '@hooks/useStepsExporting';
import type { Review } from '../../../types/api';

export const ReviewsBlock: React.FC = () => {
  const { data: reviewsData, isLoading } = useReviews();

  if (isLoading) {
    return <div>Loading reviews...</div>;
  }

  if (!reviewsData) {
    return null;
  }

  return (
    <section className={styles.reviewsBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Обзоры
        </Typography>

        <div className={styles.cards}>
          {reviewsData.map((review: Review) => (
            <ReviewsCard
              key={review.id}
              imageUrl={review.image || '/images/default-review.jpg'}
              imageAlt={review.title}
              title={review.title}
              date={review.date}
              description={review.description?.replace(/<[^>]*>/g, '') || ''}
              className={styles.reviewCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
