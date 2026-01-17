import styles from './ServicesCards.module.scss';
import { IconGraph, IconMedal, IconSteps } from '../assets/Icons';
import { ServiceCard } from '../components/ServiceCard';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const ServicesCards: React.FC = () => {
  return (
    <section className={styles.services}>
      <Container className={styles.container}>
        <ServiceCard
          title='Помощь экспортерам'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={<IconSteps color='currentColor' />}
        />
        <ServiceCard
          title='Аналитика'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={<IconGraph color='currentColor' />}
        />
        <ServiceCard
          title='Сертификация'
          description='Краткое описание новости (до 200 символов). Пример текста, дающий пользователю поним...'
          icon={<IconMedal color='currentColor' />}
        />
      </Container>
    </section>
  );
};
