import styles from './AboutHero.module.scss';
import BackgroundImage from '../../../../shared/assets/images/AboutPageHeroBackground.png';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const AboutHero: React.FC = () => {
  const backgroundStyle = {
    background: `
      linear-gradient(85.81deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.66%),
      url(${BackgroundImage})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <section className={styles.hero} style={backgroundStyle}>
      <Container>
        <BreadCrumbs />

        <div className={styles.content}>
          <Typography color='white' variant='h1' className={styles.title}>
            О центре
          </Typography>
          <Typography color='white' variant='body' weight='regular' className={styles.description}>
            Мы помогаем бизнесу выходить на международные рынки, продвигая кыргызскую продукцию за
            рубеж.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
