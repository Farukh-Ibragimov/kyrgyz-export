import styles from './StepsToExport.module.scss';
import { StepsToExportProps } from '../types/types';
import React from 'react';

export const StepsToExport: React.FC<StepsToExportProps> = ({
  stepNumber,
  title,
  isActive = false,
  className = '',
}) => {
  return (
    <div className={`${styles.step} ${isActive ? styles.active : ''} ${className}`}>
      <div className={styles.circle}>
        <span className={styles.number}>{stepNumber}</span>
      </div>
      <h3 className={styles.title}>{title}</h3>
    </div>
  );
};
