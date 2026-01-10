import styles from './GuideCard.module.scss';
import { GuideCardProps } from '../types/types';
import React from 'react';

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
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {additionalInfo && <p className={styles.additionalInfo}>{additionalInfo}</p>}
      </div>
    </div>
  );
};
