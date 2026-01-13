import styles from './ErrorBlock.module.scss';
import { Typography } from '@shared/ui';
import { ErrorImage } from '@shared/assets/images/ErrorImage';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '@shared/ui/container/view/Container';

export const ErrorBlock: React.FC = () => {
  const navigate = useNavigate();
  const handleGoHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate('/');
    }, 100);
  };

  return (
    <section className={styles.error}>
      <Container className={styles.container}>
        <div className={styles.errorWrapper}>
          <div className={styles.imageContainer}>
            <ErrorImage />
          </div>
          <div className={styles.content}>
            <Typography variant='h5' className={styles.title}>
              Упс... что-то пошло не так
            </Typography>
            <Typography variant='body' className={styles.description}>
              Мы не можем найти то, что вы искали
            </Typography>
            <CustomButton onClick={handleGoHome} className={styles.return} variant='primary'>
              Вернуться
            </CustomButton>
          </div>
        </div>
      </Container>
    </section>
  );
};
