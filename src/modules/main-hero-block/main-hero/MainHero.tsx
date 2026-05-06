import styles from './MainHero.module.scss';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { ContactFormModal } from '@shared/ui/contactFormModal';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import { OptimizedImage } from '@shared/ui/optimizedImage';
import React, { useState, memo } from 'react';
import { useMainBanner } from '@hooks/useMainPage';
import type { MainBanner } from '../../../types/api';

const MainHeroContent = memo(({ banner }: { banner: MainBanner }) => (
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
          <OptimizedImage
            className={styles.video}
            src={resolveImageUrl(banner.image)}
            alt="Banner"
            priority={true}
          />
        ) : null}
      </div>
    </Container>
  </section>
));

MainHeroContent.displayName = 'MainHeroContent';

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
    return null;
  }

  if (error || !banner) {
    return null;
  }

  return (
    <>
      <MainHeroContent banner={banner} />
      <ContactFormModal
        isOpen={isContactModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};
