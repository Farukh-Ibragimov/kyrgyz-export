import styles from './ReviewsBlock.module.scss';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { ReviewsCard } from '@shared/ui/cards/reviewsCard/view/ReviewsCard';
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
    <section className={styles.reviews}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Обзоры
        </Typography>

        <div className={styles.cards}>
          {reviewsData.map((review: Review) => (
            <ReviewsCard
              key={review.id}
              imageUrl={resolveImageUrl(review.image)}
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
