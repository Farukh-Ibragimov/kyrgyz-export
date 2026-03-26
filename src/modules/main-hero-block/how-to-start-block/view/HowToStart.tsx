import styles from './HowToStart.module.scss';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm';
import { Modal } from '@shared/ui/modal/view/Modal';
import React, { useState } from 'react';
import { useExportGuide } from '@shared/hooks/useMainPageData';

export const HowToStart: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const { data: exportGuide, isLoading, error } = useExportGuide();

  const handleStartClick = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !exportGuide || exportGuide.length === 0) {
    return <div>Error loading export guide</div>;
  }

  const guide = exportGuide[0];

  
  return (
    <>
      <section className={styles.howToStart} style={{ backgroundImage: `url(${guide.image})` }}>
        <Typography variant='h5' color='white' className={styles.title}>
          {guide.title}
        </Typography>

        <Typography variant='body' weight='regular' color='white' className={styles.description}>
          {guide.description}
        </Typography>

        <CustomButton
          onClick={handleStartClick}
          className={styles.startButton}
          variant='primary'
          color='orange'
          withArrows={false}
        >
          Начать
        </CustomButton>
      </section>

      {isContactModalOpen && (
        <Modal onClose={handleCloseModal}>
          <ContactForm />
        </Modal>
      )}
    </>
  );
};
