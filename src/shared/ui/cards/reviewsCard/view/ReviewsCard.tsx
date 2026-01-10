import styles from './ReviewsCard.module.scss';
import { ReviewsCardProps } from '../types/types';
import React from 'react';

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
    e.currentTarget.src = '/default-review-image.jpg';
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
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.date}>{date}</div>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};
