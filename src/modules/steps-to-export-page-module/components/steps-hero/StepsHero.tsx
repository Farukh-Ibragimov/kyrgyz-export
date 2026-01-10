import styles from './StepsHero.module.scss';
import StepsHeroBackground from '../../../../shared/assets/images/StepsToExportHeroBG.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const StepsHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(86.57deg, rgba(6, 6, 6, 0.8) 20.06%, rgba(6, 6, 6, 0) 91.64%), url(${StepsHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Шаги к экспорту</h1>
          <p className={styles.description}>
            Упростите экспортные процессы с помощью нашего полного руководства и аналитических
            инструментов. Откройте новые горизонты для вашего бизнеса.
          </p>
        </div>
      </div>
    </section>
  );
};
