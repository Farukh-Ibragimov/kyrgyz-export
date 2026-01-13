import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import RexHeroBachground from '@shared/assets/images/RexPageHero.jpg';

export const RexHero = () => {
  return (
    <HeroBlock
      title='REX'
      description='Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей на международных рынках. Мы сопровождаем компании на всех этапах экспортной деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных партнёров.'
      image={RexHeroBachground}
    />
  );
};
