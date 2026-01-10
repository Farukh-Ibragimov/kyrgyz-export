import styles from './FinancialHeroBlock.module.scss';
import FinancialToolsHeroBackground from '../../../../shared/assets/images/FinancialToolsHeroBackground.jpg';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import React from 'react';

export const FinancialHeroBlock: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(86.18deg, rgba(0, 0, 0, 0.7) 2.05%, rgba(0, 0, 0, 0) 97.93%), url(${FinancialToolsHeroBackground})`,
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Финансовые инструменты экспортерам</h1>
          <p className={styles.description}>
            Справочник по кредитам, гарантиям, страхованию и программам поддержки — собранные файлы,
            ролики и последние новости в одном месте.
          </p>
        </div>
      </div>
    </section>
  );
};
