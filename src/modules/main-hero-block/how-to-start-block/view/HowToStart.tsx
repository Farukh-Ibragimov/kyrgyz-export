import styles from './HowToStart.module.scss';
import { Typography } from '@shared/ui';
import { ContactFormModal } from '@shared/ui/contactFormModal';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { useExportGuide } from '@hooks/useMainPage';
import type { ExportGuide } from '../../../../types/api';
import React, { useState, memo } from 'react';

const HowToStartContent = memo(({ guide, onStartClick }: { guide: ExportGuide; onStartClick: () => void }) => (
  <section className={styles.howToStart} style={{ backgroundImage: `url(${guide.image})` }}>
    <Typography variant='h5' color='white' className={styles.title}>
      {guide.title}
    </Typography>

    <Typography variant='body' weight='regular' color='white' className={styles.description}>
      <div dangerouslySetInnerHTML={{ __html: guide.description }} />
    </Typography>

    <CustomButton
      onClick={onStartClick}
      className={styles.startButton}
      variant='primary'
      color='orange'
      withArrows={false}
    >
      Начать
    </CustomButton>
  </section>
));

HowToStartContent.displayName = 'HowToStartContent';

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
    return null;
  }

  if (error || !exportGuide || exportGuide.length === 0) {
    return null;
  }

  const guide = exportGuide[0];

  return (
    <>
      <HowToStartContent guide={guide} onStartClick={handleStartClick} />
      <ContactFormModal
        isOpen={isContactModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};
