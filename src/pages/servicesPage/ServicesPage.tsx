import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ProfessionalServicesBlock, ServicesAccordionsBlock } from '@modules/services-page-module';
import { TextBlock } from '@modules/services-page-module/TextBlock/TextBlock';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const ServicesPage: FC = () => {
  return (
    <div className='services-page'>
      <CustomHeroBlock data={DataHeroBlock.services} />
      <ProfessionalServicesBlock />
      <TextBlock />
      <ServicesAccordionsBlock />
    </div>
  );
};
