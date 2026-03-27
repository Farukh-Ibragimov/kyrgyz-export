import styles from './MainHero.module.scss';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { Container } from '@shared/ui/container/view/Container';
import { Modal } from '@shared/ui/modal/view/Modal';
import React, { useState } from 'react';
import { useMainBanner } from '@hooks/useMainPage';

export const MainHero: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const { data: banner, isLoading, error } = useMainBanner();

  const handleConsultationClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !banner) {
    return <div>Error loading banner</div>;
  }

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.container}>
          <div className={styles.content}>
            <Typography variant='h1' color='white' className={styles.title}>
              {banner.title}
            </Typography>
            <div
              className={styles.description}
              dangerouslySetInnerHTML={{ __html: banner.description }}
            />
            <CustomButton
              color='orange'
              variant='primary'
              className={styles.get_consultation_btn}
              onClick={handleConsultationClick}
              withArrows={false}
            >
              Получить консультацию
            </CustomButton>
          </div>

          <div className={styles.media}>
            {banner.video ? (
              <video
                className={styles.video}
                controls
                controlsList='nodownload'
                autoPlay
                muted
                loop
                playsInline
                poster='/images/video-poster.jpg'
              >
                <source src={banner.video} type='video/mp4' />
                Ваш браузер не поддерживает видео
              </video>
            ) : banner.image ? (
              <img
                className={styles.video}
                src={banner.image}
                alt="Banner"
              />
            ) : null}
          </div>
        </Container>
      </section>
      {isContactModalOpen && (
        <Modal onClose={handleCloseModal}>
          <ContactForm />
        </Modal>
      )}
    </>
  );
};
