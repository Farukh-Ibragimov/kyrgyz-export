import styles from './CertificationHero.module.scss';
import CertificationHeroBackground from '../../../../shared/assets/images/CertificationHero.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const CertificationHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        background: `linear-gradient(85.55deg, rgba(0, 0, 0, 0.7) 4.58%, rgba(0, 0, 0, 0) 101.2%), url(${CertificationHeroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />
        <div className={styles.content}>
          <h1 className={styles.title}>Сертификация </h1>

          <p className={styles.description}>
            Помогаем экспортёрам получить международные сертификаты качества для выхода на новые
            рынки. Сертификация открывает путь к доверию покупателей и международному
            сотрудничеству.
          </p>
        </div>
      </div>
    </section>
  );
};
