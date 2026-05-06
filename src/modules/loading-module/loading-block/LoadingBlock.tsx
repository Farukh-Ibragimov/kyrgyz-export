import styles from './LoadingBlock.module.scss';
import {
  LoadingImage,
  LoadingImageTablet,
  LoadingImageMobile,
} from '@shared/assets/images/LoadingImage';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React, { useState, useEffect } from 'react';

export const LoadingBlock: React.FC = () => {
  const [windowWidth, setWindowWidth] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth;
    }
    return 1024;
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getLoadingImage = () => {
    if (windowWidth <= 720) {
      return <LoadingImageMobile />;
    } else if (windowWidth <= 1030) {
      return <LoadingImageTablet />;
    } else {
      return <LoadingImage />;
    }
  };

  return (
    <div className={styles.loading}>
      <Container className={styles.container}>
        <Typography variant='body' color='text' className={styles.description}>
          Пожалуйста подождите
        </Typography>
        <Typography variant='h4' color='primary' className={styles.title}>
          Загрузка...
        </Typography>
        <div className={styles.spinnerWrapper}>{getLoadingImage()}</div>
      </Container>
    </div>
  );
};
