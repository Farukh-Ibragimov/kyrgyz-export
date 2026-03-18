import { reviewsData } from './data/reviews-data';
import styles from './ReviewsBlock.module.scss';
import { Typography } from '@shared/ui';
import { ReviewsCard } from '@shared/ui/cards/reviewsCard/view/ReviewsCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';

export const ReviewsBlock: React.FC = () => {
  return (
    <section className={styles.reviewsBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Обзоры
        </Typography>

        <div className={styles.cards}>
          {reviewsData.map((review) => (
            <ReviewsCard
              key={review.id}
              imageUrl={review.imageUrl}
              imageAlt={review.title}
              title={review.title}
              date={review.date}
              description={review.description}
              className={styles.reviewCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
