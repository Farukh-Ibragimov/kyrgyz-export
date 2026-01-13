import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import { FC } from 'react';
import VendorsHeroBackground from '@shared/assets/images/VendorsPageHero.png';

export const VendorsHero: FC = () => {
  return (
    <HeroBlock
      image={VendorsHeroBackground}
      title='Поставщики услуг'
      description='Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.'
    />
  );
};
