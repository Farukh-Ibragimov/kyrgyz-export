import styles from './AcademyHero.module.scss';
import AcademyHeroBackground from '../../../../shared/assets/images/AcademyExport.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const AcademyHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(85.47deg, rgba(0, 0, 0, 0.8) 5.98%, rgba(0, 0, 0, 0) 98.78%), url(${AcademyHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Академия экспорта</h1>
          <p className={styles.description}>
            Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей
            на международных рынках. Мы сопровождаем компании на всех этапах экспортной
            деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных
            партнёров.
          </p>
        </div>
      </div>
    </section>
  );
};
