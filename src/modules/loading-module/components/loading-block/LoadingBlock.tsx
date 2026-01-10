import styles from './LoadingBlock.module.scss';
import { LoadingImage } from '@shared/assets/images/LoadingImage';
import React from 'react';

export const LoadingBlock: React.FC = () => {
  return (
    <div className={styles.loading}>
      <div className={styles.container}>
        <p className={styles.description}>Пожалуйста подождите</p>
        <h1 className={styles.title}>Загрузка...</h1>
        <div className={styles.spinnerWrapper}>
          <LoadingImage />
        </div>
      </div>
    </div>
  );
};
