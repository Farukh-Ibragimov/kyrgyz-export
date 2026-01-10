import styles from './Leadership.module.scss';
import { PersonCard } from '@modules/about-page-module/components/leadership/components/PersonCard';
import Person1Image from '@shared/assets/images/Person1.jpg';
import Person2Image from '@shared/assets/images/Person2.jpg';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const Leadership: React.FC = () => {
  return (
    <section className={styles.leadership}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Руководство
        </Typography>

        <div className={styles.cards}>
          <PersonCard
            imageUrl={Person1Image}
            imageAlt='Таалайбек Айбек уулу Асанов'
            name='Таалайбек Айбек уулу Асанов'
            position='Генеральный директор. Руководство центром и стратегическое развитие.'
            className={styles.personCard}
          />

          <PersonCard
            imageUrl={Person2Image}
            imageAlt='Такиров Урмат Канатбекович'
            name='Такиров Урмат Канатбекович'
            position='Зам. директора. Внешнеэкономическая деятельность и экспортные связи.'
            className={styles.personCard}
          />
        </div>
      </Container>
    </section>
  );
};
