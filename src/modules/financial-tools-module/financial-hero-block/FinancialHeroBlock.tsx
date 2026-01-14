import FinancialToolsHeroBackground from '@shared/assets/images/FinancialToolsHeroBackground.jpg';
import { HeroBlock } from '@shared/ui/heroBlock/view/HeroBlock';
import React from 'react';

export const FinancialHeroBlock: React.FC = () => {
  return (
    <HeroBlock
      title='Финансовые инструменты экспортерам'
      description='Справочник по кредитам, гарантиям, страхованию и программам поддержки — собранные файлы,
            ролики и последние новости в одном месте.'
      image={FinancialToolsHeroBackground}
    />
  );
};
