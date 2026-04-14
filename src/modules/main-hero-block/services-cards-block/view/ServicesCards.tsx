import styles from './ServicesCards.module.scss';
import { IconGraph, IconMedal, IconSteps } from '../assets/Icons';
import { ServiceCard } from '../components/ServiceCard';
import { Container } from '@shared/ui/container/view/Container';
import React, { memo, useMemo } from 'react';
import { usePathPages } from '@hooks/useMainPage';

const ServicesCardsContent = memo(({ pathPages }: { pathPages: any[] }) => {
  const cleanedPathPages = useMemo(() => pathPages.map((page: any) => ({
    ...page,
    description: page.description.replace(/<[^>]*>/g, '')
  })), [pathPages]);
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

  return (
    <>
      {cleanedPathPages.map((page: any) => (
        <ServiceCard
          key={page.id}
          title={page.title}
          description={page.description}
          icon={getIconForTitle(page.title)}
          onButtonClick={() => handleCardClick(page.title)}
        />
      ))}
    </>
  );
});

ServicesCardsContent.displayName = 'ServicesCardsContent';

export const ServicesCards: React.FC = () => {
  const { data: pathPages, isLoading, error } = usePathPages();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error || !pathPages) {
    return <div>Error loading services</div>;
  }

  return (
    <section className={styles.services}>
      <Container className={styles.container}>
        <ServicesCardsContent pathPages={pathPages} />
      </Container>
    </section>
  );
};
