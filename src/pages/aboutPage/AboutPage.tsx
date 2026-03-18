import { Goals, History, Leadership, Structure } from '@modules/about-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const AboutPage: FC = () => {
  return (
    <div className='about-page'>
      <CustomHeroBlock data={DataHeroBlock.about} />
      <History />
      <Goals />
      <Leadership />
      <Structure />
    </div>
  );
};
