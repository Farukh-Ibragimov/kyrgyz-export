import styles from './ReviewsCard.module.scss';
import { ReviewsCardProps } from '../types/types';
import { Typography } from '@shared/ui/typography/view/Typography';

export const ReviewsCard: React.FC<ReviewsCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  date,
  description,
  onClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== '/default-review-image.jpg') {
      e.currentTarget.src = '/default-review-image.jpg';
    }
  };

  return (
    <div
      className={`${styles.card} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.imageContainer}>
        <img
          src={imageUrl}
          alt={imageAlt || title}
          className={styles.image}
          onError={handleImageError}
        />
      </div>

      <div className={styles.content}>
        <Typography variant='body' className={styles.title}>
          {title}
        </Typography>
        <Typography variant='microBody2' color='text' className={styles.date}>
          {date}
        </Typography>
        <Typography variant='microBody' color='text' className={styles.description}>
          {description}
        </Typography>
      </div>
    </div>
  );
};
