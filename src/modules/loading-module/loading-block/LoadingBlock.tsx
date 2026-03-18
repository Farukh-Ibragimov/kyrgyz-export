import styles from './LoadingBlock.module.scss';
import {
  LoadingImage,
  LoadingImageTablet,
  LoadingImageMobile,
} from '@shared/assets/images/LoadingImage';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React, { useEffect, useState, useRef } from 'react';

export const LoadingBlock: React.FC = () => {
  const [windowWidth, setWindowWidth] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth;
    }
    return 1024; 
  });
  
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const progressInterval = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      
      if (isInitialLoad) {
        let progress = 0;
        progressInterval.current = setInterval(() => {
          progress += Math.random() * 30;
          if (progress >= 100) {
            progress = 100;
            setLoadingProgress(progress);
            if (progressInterval.current) {
              clearInterval(progressInterval.current);
            }
            setTimeout(() => setIsInitialLoad(false), 500);
          } else {
            setLoadingProgress(progress);
          }
        }, 200);
      }
      
      return () => {
        window.removeEventListener('resize', handleResize);
        if (progressInterval.current) {
          clearInterval(progressInterval.current);
        }
      };
    }
  }, [isInitialLoad]);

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
        <div className={styles.spinnerWrapper}>
          {getLoadingImage()}
        </div>
      </Container>
    </div>
  );
};
