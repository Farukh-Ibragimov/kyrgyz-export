import styles from './GuideCard.module.scss';
import { GuideCardProps } from '../types/types';
import React from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';

export const GuideCard: React.FC<GuideCardProps> = ({
  title,
  description,
  additionalInfo,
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
      <div className={styles.content}>
        <Typography variant='body' className={styles.title}>
          {title}
        </Typography>
        <Typography variant='microBody' color='text' className={styles.description}>
          {description}
        </Typography>
        {additionalInfo && (
          <Typography variant='microBody2' color='text' className={styles.additionalInfo}>
            {additionalInfo}
          </Typography>
        )}
      </div>
    </div>
  );
};
