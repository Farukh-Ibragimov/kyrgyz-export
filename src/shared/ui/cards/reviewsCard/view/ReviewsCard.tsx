import styles from './ReviewsCard.module.scss';
import { ReviewsCardProps } from '../types/types';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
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
  return (
    <div
      className={`${styles.card} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.imageContainer}>
        <img
          src={resolveImageUrl(imageUrl)}
          alt={imageAlt || title}
          className={styles.image}
          onError={applyImageFallback}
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
