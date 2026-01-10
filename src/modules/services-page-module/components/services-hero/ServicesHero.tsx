import styles from './ServicesHero.module.scss';
import ServicesHeroBackground from '../../../../shared/assets/images/ServicesBackground.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const ServicesHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(85.67deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 96.52%), url(${ServicesHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />
        <div className={styles.content}>
          <h1 className={styles.title}>Услуги центра</h1>
          <p className={styles.description}>
            Полный спектр решений для развития бизнеса за рубежом: сопровождение сделок, логистика и
            таможня.
          </p>
        </div>
      </div>
    </section>
  );
};
