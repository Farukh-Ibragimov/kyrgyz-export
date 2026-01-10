import styles from './ErrorBlock.module.scss';
import { ErrorImage } from '@shared/assets/images/ErrorImage';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import React from 'react';
import { useNavigate } from 'react-router-dom';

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
      <div className={styles.container}>
        <div className={styles.errorWrapper}>
          <div className={styles.imageContainer}>
            <ErrorImage />
          </div>
          <div className={styles.content}>
            <h1 className={styles.title}>Упс... что-то пошло не так</h1>
            <p className={styles.description}>Мы не можем найти то, что вы искали</p>
            <CustomButton onClick={handleGoHome} className={styles.return} variant='primary'>
              Вернуться
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  );
};
