import styles from './ExportCaravanHero.module.scss';
import ExportCaravanHeroBackground from '../../../../shared/assets/images/ExportCaravanHeroBackground.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const ExportCaravanHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(85.8deg, rgba(0, 0, 0, 0.8) 0.17%, rgba(0, 0, 0, 0) 99.83%), url(${ExportCaravanHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Export Caravan</h1>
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
