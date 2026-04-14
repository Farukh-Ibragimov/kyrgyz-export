import styles from './ErrorBlock.module.scss';
import { Typography } from '@shared/ui';
import { ErrorImage, ErrorImageTablet, ErrorImageMobile } from '@shared/assets/images/ErrorImage';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { useNavigate } from 'react-router-dom';
import { Container } from '@shared/ui/container/view/Container';
import { useState, useEffect } from 'react';

export const ErrorBlock: React.FC = () => {
  const navigate = useNavigate();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const handleGoHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      navigate('/');
    }, 100);
  };
  const getErrorImage = () => {
    if (windowWidth <= 720) {
      return <ErrorImageMobile />;
    } else if (windowWidth <= 1030) {
      return <ErrorImageTablet />;
    } else {
      return <ErrorImage />;
    }
  };

  return (
    <section className={styles.error}>
      <Container className={styles.container}>
        <div className={styles.errorWrapper}>
          <div className={styles.imageContainer}>{getErrorImage()}</div>
          <div className={styles.content}>
            <Typography variant='h5' className={styles.title}>
              Упс... что-то пошло не так
            </Typography>
            <Typography variant='body' className={styles.description}>
              Мы не можем найти то, что вы искали
            </Typography>
            <CustomButton onClick={handleGoHome} className={styles.return} variant='primary' withArrows={false}>
              Вернуться
            </CustomButton>
          </div>
        </div>
      </Container>
    </section>
  );
};
