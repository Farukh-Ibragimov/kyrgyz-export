import styles from './ExportCaravanHero.module.scss';
import { Typography } from '@shared/ui';
import ExportCaravanHeroBackground from '@shared/assets/images/ExportCaravanHeroBackground.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const ExportCaravanHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(85.8deg, rgba(0, 0, 0, 0.8) 0.17%, rgba(0, 0, 0, 0) 99.83%), url(${ExportCaravanHeroBackground})`,
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <Typography variant='h1' color='white' className={styles.title}>
            Export Caravan
          </Typography>
          <Typography variant='body' color='white' weight='regular' className={styles.description}>
            Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей
            на международных рынках. Мы сопровождаем компании на всех этапах экспортной
            деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных
            партнёров.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
