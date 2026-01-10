import styles from './AnalyticsHero.module.scss';
import AnalyticsHeroBackground from '../../../../shared/assets/images/AnalyticsHeroBackground.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const AnalyticsHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(87.48deg, rgba(0, 0, 0, 0.5) 0.91%, rgba(0, 0, 0, 0) 97.31%), url(${AnalyticsHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Аналитика</h1>
          <p className={styles.description}>
            Доступ к актуальной информации о зарубежных рынках, торговых барьерах и возможностях
            экспорта. Мы предоставляем аналитические материалы, которые помогают компаниям принимать
            стратегические решения и расширять своё присутствие на международных рынках.
          </p>
        </div>
      </div>
    </section>
  );
};
