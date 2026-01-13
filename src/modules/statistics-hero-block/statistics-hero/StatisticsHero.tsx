import StatisticsBackground from '@shared/assets/images/StatisticsHeroBlock.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const StatisticsHero: React.FC = () => {
  return (
    <HeroBlock
      title={'Статистика'}
      description='Статистика — это наука, которая изучает разные явления и процессы с помощью чисел. Она
            собирает данные, анализирует их и делает выводы о том, как что-то меняется или
            развивается со временем. Статистика помогает понять реальную картину происходящего и
            принимать решения, основанные на фактах, а не на догадках.'
      image={StatisticsBackground}
    />
  );
};
