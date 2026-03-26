import styles from './AnalyticsCard.module.scss';
import ArrowIcon from '../../../../assets/icons/arrow-right.svg';
import { AnalyticsCardProps } from '../types/types';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React from 'react';

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  imageUrl,
  imageAlt,
  date,
  title,
  description,
  onDetailsClick,
  onClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-analytics-image.jpg';
  };

  return (
    <div 
      className={`${styles.card} ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <img
        src={imageUrl}
        alt={imageAlt || title}
        className={styles.image}
        onError={handleImageError}
      />

      <div className={styles.content}>
        <div className={styles.date}>{date}</div>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description}>{description}</div>

        <div className={styles.footer}>
          <div className={styles.emptyContainer}></div>
          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='text'
              onClick={onDetailsClick}
              className={styles.detailsButton}
            >
              Подробнее
              <img src={ArrowIcon} alt='Arrow' className={styles.arrowIcon} />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
