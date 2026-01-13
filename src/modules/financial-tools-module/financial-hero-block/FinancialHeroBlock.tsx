import styles from './FinancialHeroBlock.module.scss';
import FinancialToolsHeroBackground from '@shared/assets/images/FinancialToolsHeroBackground.jpg';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const FinancialHeroBlock: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(86.18deg, rgba(0, 0, 0, 0.7) 2.05%, rgba(0, 0, 0, 0) 97.93%), url(${FinancialToolsHeroBackground})`,
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <Typography variant='h1' color='white' className={styles.title}>
            Финансовые инструменты экспортерам
          </Typography>
          <Typography variant='body' color='white' weight='regular' className={styles.description}>
            Справочник по кредитам, гарантиям, страхованию и программам поддержки — собранные файлы,
            ролики и последние новости в одном месте.
          </Typography>
        </div>
      </Container>
    </section>
  );
};
