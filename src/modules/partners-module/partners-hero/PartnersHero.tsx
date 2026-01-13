import PartnersHeroBackground from '@shared/assets/images/PartnersHeroBackground.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const PartnersHero: React.FC = () => {
  return (
    <>
      <HeroBlock
        image={PartnersHeroBackground}
        title='Партнеры'
        description='Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателейна международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.'
      />
    </>
  );
};
