import styles from './AnalyticsHero.module.scss';
import AnalyticsHeroBackground from '@shared/assets/images/AnalyticsHeroBackground.jpg';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const AnalyticsHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: ` url(${AnalyticsHeroBackground})`,
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <Typography variant='h1' color='white' className={styles.title}>
            Аналитика
          </Typography>
          <Typography color='white' variant='body' className={styles.description}>
            Доступ к актуальной информации о зарубежных рынках, торговых барьерах и возможностях
            экспорта. Мы предоставляем аналитические материалы, которые помогают компаниям принимать
            стратегические решения и расширять своё присутствие на международных рынках.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
