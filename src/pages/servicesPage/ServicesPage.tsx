import {
  ProfessionalServicesBlock,
  ServicesAccordionsBlock,
  ServicesHero,
} from '@modules/services-page-module';
import { FC } from 'react';

export const ServicesPage: FC = () => {
  return (
    <div className='services-page'>
      <ServicesHero />
      <ProfessionalServicesBlock />
      <ServicesAccordionsBlock />
    </div>
  );
};
