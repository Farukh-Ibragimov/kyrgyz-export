import styles from './MainHero.module.scss';
import MainVideoDemo from '../../../../shared/assets/videos/demo-video.mp4';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { ContactFormData } from '@shared/ui/contactForm/types/types'; // ← ДОБАВИЛИ импорт типа
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { Container } from '@shared/ui/container/view/Container';
import React, { useState } from 'react';

export const MainHero: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleConsultationClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
  };

  const handleFormSubmit = (formData: ContactFormData) => {
    console.log('Form submitted:', formData);
    // Здесь можно отправить данные на бекенд
  };

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.container}>
          <div className={styles.content}>
            <Typography variant='h1' color='white' className={styles.title}>
              Экспорт. Рост. Будущее
            </Typography>
            <Typography
              color='white'
              variant='body'
              weight='regular'
              className={styles.description}
            >
              {`«КыргызЭкспорт» помогает компаниям выходить
на международные рынки и укреплять позиции отечественного бизнеса
за рубежом. Мы поддерживаем экспортёров, вдохновляем на
масштабное мышление и создаём новые возможности
для развития`}
            </Typography>
            <CustomButton
              color='orange'
              variant='primary'
              className={styles.get_consultation_btn}
              onClick={handleConsultationClick}
            >
              Получить консультацию
            </CustomButton>
          </div>

          <div className={styles.media}>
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
              <source src={MainVideoDemo} type='video/mp4' />
              Ваш браузер не поддерживает видео
            </video>
          </div>
        </Container>
      </section>

      <ContactForm
        isOpen={isContactModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
      />
    </>
  );
};
