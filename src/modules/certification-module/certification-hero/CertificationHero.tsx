import styles from './CertificationHero.module.scss';
import CertificationHeroBackground from '@shared/assets/images/CertificationHero.jpg';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const CertificationHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: ` url(${CertificationHeroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />
        <div className={styles.content}>
          <Typography color='white' variant='h1' className={styles.title}>
            Сертификация{' '}
          </Typography>

          <Typography color='white' variant='body' weight='regular' className={styles.description}>
            Помогаем экспортёрам получить международные сертификаты качества для выхода на новые
            рынки. Сертификация открывает путь к доверию покупателей и международному
            сотрудничеству.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
