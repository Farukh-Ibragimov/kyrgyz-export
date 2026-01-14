import CertificationHeroBackground from '@shared/assets/images/CertificationHero.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const CertificationHero: React.FC = () => {
  return (
    <HeroBlock
      title='Сертификация'
      description='Помогаем экспортёрам получить международные сертификаты качества для выхода на новые
            рынки. Сертификация открывает путь к доверию покупателей и международному
            сотрудничеству.'
      image={CertificationHeroBackground}
    />
  );
};
