import AcademyHeroBackground from '@shared/assets/images/AcademyExport.jpg';
import React from 'react';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';

export const AcademyHero: React.FC = () => {
  return (
    <HeroBlock
      title='Академия экспорта'
      description='Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей
            на международных рынках. Мы сопровождаем компании на всех этапах экспортной
            деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных
            партнёров.'
      image={AcademyHeroBackground}
    />
  );
};
