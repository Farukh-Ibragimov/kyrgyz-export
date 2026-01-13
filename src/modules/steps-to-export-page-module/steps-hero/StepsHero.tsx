import StepsHeroBackground from '@shared/assets/images/StepsToExportHeroBG.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const StepsHero: React.FC = () => {
  return (
    <HeroBlock
      image={StepsHeroBackground}
      title='Шаги к экспорту'
      description={
        'Упростите экспортные процессы с помощью нашего полного руководства и аналитических инструментов. Откройте новые горизонты для вашего бизнеса.'
      }
    />
  );
};
