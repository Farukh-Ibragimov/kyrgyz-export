import styles from './MainHero.module.scss';
import { useMainBanner } from '@hooks/useMainPage';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { ContactFormModal } from '@shared/ui/contactFormModal';
import { NonSeekableVideo } from '@shared/ui/nonSeekableVideo/NonSeekableVideo';
import { OptimizedImage } from '@shared/ui/optimizedImage';
import React, { memo, useState } from 'react';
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
          <NonSeekableVideo
            className={styles.video}
            src={banner.video}
            autoPlay
            muted
            playsInline
            poster='/images/video-poster.jpg'
          />
        ) : banner.image ? (
          <OptimizedImage
            className={styles.video}
            src={resolveImageUrl(banner.image)}
            alt='Banner'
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
