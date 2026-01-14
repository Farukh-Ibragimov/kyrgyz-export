import { FC } from 'react';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';

export const ExhHeroBlock: FC = () => {
  return (
    <HeroBlock
      title='Список выставок и торговых миссий'
      description='Фильтруйте мероприятия по стране, сектору и месяцу, чтобы узнать о выставках и
              торговых миссиях.'
      image='https://economist.kg/content/images/2025/11/shutterstock_160448204_1-1.jpg'
    />
  );
};
