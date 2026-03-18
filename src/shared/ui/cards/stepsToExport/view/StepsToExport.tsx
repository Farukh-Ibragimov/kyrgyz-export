import styles from './StepsToExport.module.scss';
import { StepsToExportProps } from '../types/types';
import React from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';

export const StepsToExport: React.FC<StepsToExportProps> = ({
  stepNumber,
  title,
  isActive = false,
  className = '',
  onClick,
}) => {
  return (
    <div
      onClick={() => onClick(stepNumber)}
      className={`${styles.step} ${isActive ? styles.active : ''} ${className}`}
    >
      <div className={styles.circle}>
        <span className={styles.number}>{stepNumber}</span>
      </div>
      <Typography variant='microBody' weight='medium' className={styles.title}>
        {title}
      </Typography>
    </div>
  );
};
