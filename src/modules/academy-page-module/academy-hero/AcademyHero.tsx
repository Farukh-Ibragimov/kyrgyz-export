import styles from './AcademyHero.module.scss';
import AcademyHeroBackground from '@shared/assets/images/AcademyExport.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';

export const AcademyHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: ` url(${AcademyHeroBackground})`,
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <Typography variant='h3' color='white' className={styles.title}>
            Академия экспорта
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
