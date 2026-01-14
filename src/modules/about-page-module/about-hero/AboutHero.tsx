import BackgroundImage from '@shared/assets/images/AboutPageHeroBackground.png';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const AboutHero: React.FC = () => {
  return (
    <>
      <HeroBlock
        image={BackgroundImage}
        title=' О центре'
        description='Мы помогаем бизнесу выходить на международные рынки, продвигая кыргызскую продукцию за
              рубеж.'
      />
    </>
  );
};
