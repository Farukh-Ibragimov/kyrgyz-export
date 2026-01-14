import AnalyticsHeroBackground from '@shared/assets/images/AnalyticsHeroBackground.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const AnalyticsHero: React.FC = () => {
  return (
    <HeroBlock
      title='Аналитика'
      description='Доступ к актуальной информации о зарубежных рынках, торговых барьерах и возможностях
            экспорта. Мы предоставляем аналитические материалы, которые помогают компаниям принимать
            стратегические решения и расширять своё присутствие на международных рынках.'
      image={AnalyticsHeroBackground}
    />
  );
};
