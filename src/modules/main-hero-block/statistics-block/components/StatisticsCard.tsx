import styles from './StatisticsCard.module.scss';
import { StatisticsCardProps } from '../types/types';
import { Typography } from '@shared/ui';
import React from 'react';

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  number,
  title,
  description,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.content}>
        <div className={styles.number}>{number}</div>

        <Typography variant='textBlock' className={styles.title}>
          {title}
        </Typography>
        <Typography truncate={120} variant='microBody' color='text' className={styles.description}>
          {description}
        </Typography>
      </div>
    </div>
  );
};
