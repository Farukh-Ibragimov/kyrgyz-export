import TradeHousesBackground from '@shared/assets/images/TradeHousesHeroBackground.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const TradeHousesHero: React.FC = () => {
  return (
    <HeroBlock
      title='Торговые дома и представительства'
      description='Каталог крупных торговых домов и их представительств — удобно, красиво и с необычными
            формами. Нажмите на карточку, чтобы узнать больше о каждом представителе.'
      image={TradeHousesBackground}
    />
  );
};
