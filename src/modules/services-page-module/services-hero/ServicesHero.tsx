import ServicesHeroBackground from '@shared/assets/images/ServicesBackground.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const ServicesHero: React.FC = () => {
  return (
    <HeroBlock
      image={ServicesHeroBackground}
      title='Услуги центра'
      description='Полный спектр решений для развития бизнеса за рубежом: сопровождение сделок, логистика и таможня.'
    />
  );
};
