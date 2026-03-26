import styles from './ServicesCards.module.scss';
import { IconGraph, IconMedal, IconSteps } from '../assets/Icons';
import { ServiceCard } from '../components/ServiceCard';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';
import { usePathPages } from '@shared/hooks/useMainPageData';

export const ServicesCards: React.FC = () => {
  const { data: pathPages, isLoading, error } = usePathPages();

  const handleCardClick = (cardTitle: string) => {
    switch (cardTitle) {
      case 'Помощь экспортерам':
        window.location.href = '/assistForHelpers';
        break;
      case 'Аналитика':
        window.location.href = '/analytics';
        break;
      case 'Сертификация':
        window.location.href = '/certification';
        break;
      default:
        break;
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !pathPages) {
    return <div>Error loading services</div>;
  }

  const getIconForTitle = (title: string) => {
    switch (title) {
      case 'Помощь экспортерам':
        return <IconSteps color='currentColor' />;
      case 'Аналитика':
        return <IconGraph color='currentColor' />;
      case 'Сертификация':
        return <IconMedal color='currentColor' />;
      default:
        return <IconSteps color='currentColor' />;
    }
  };

  
  return (
    <section className={styles.services}>
      <Container className={styles.container}>
        {pathPages.map((page) => (
          <ServiceCard
            key={page.id}
            title={page.title}
            description={page.description.replace(/<[^>]*>/g, '')}
            icon={getIconForTitle(page.title)}
            onButtonClick={() => handleCardClick(page.title)}
          />
        ))}
      </Container>
    </section>
  );
};
