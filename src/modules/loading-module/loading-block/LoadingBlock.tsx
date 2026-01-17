import styles from './LoadingBlock.module.scss';
import { LoadingImage } from '@shared/assets/images/LoadingImage';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const LoadingBlock: React.FC = () => {
  return (
    <div className={styles.loading}>
      <Container className={styles.container}>
        <Typography variant='body' color='text' className={styles.description}>
          Пожалуйста подождите
        </Typography>
        <Typography variant='h4' color='primary' className={styles.title}>
          Загрузка...
        </Typography>
        <div className={styles.spinnerWrapper}>
          <LoadingImage />
        </div>
      </Container>
    </div>
  );
};
