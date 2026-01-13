import styles from './HowToStart.module.scss';
import BackgroundImage from '@shared/assets/images/MainBgStart.jpg';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { ContactFormData } from '@shared/ui/contactForm/types/types'; // ← ДОБАВИЛИ импорт типа
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { Container } from '@shared/ui/container/view/Container';
import React, { useState } from 'react';

export const HowToStart: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleStartClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
  };

  // ИСПРАВИЛИ тип параметра
  const handleFormSubmit = (formData: ContactFormData) => {
    console.log('Start export form submitted:', formData);
    // Здесь можно отправить данные на бэкенд
  };

  return (
    <>
      <section className={styles.howToStart} style={{ backgroundImage: `url(${BackgroundImage})` }}>
        <Container className={styles.container}>
          <Typography variant='h5' color='white' className={styles.title}>
            Как начать экспорт
          </Typography>

          <Typography variant='body' weight='regular' color='white' className={styles.description}>
            «Начать экспорт может любая компания, готовая развивать свой бизнес за пределами
            Кыргызстана.
            <br />
            Первый шаг —это выбор продукции и анализ её конкурентоспособности на зарубежных рынках.
            Затем важно подготовить документы, привести производство к международным стандартам и
            изучить условия торговли с выбранной страной. На каждом этапе вы можете рассчитывать на
            нашу поддержку: мы предоставляем консультации, помогаем с сертификацией, логистикой и
            поиском надёжных партнёров.
          </Typography>

          <CustomButton
            onClick={handleStartClick}
            className={styles.startButton}
            variant='primary'
            color='orange'
          >
            Начать
          </CustomButton>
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
