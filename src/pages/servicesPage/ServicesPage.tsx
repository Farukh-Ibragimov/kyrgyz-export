import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ProfessionalServicesBlock, ServicesAccordionsBlock } from '@modules/services-page-module';
import { TextBlock } from '@modules/services-page-module/TextBlock/TextBlock';
import { useServiceCenterBanner } from '@hooks/useServicesCenter';
import { LoadingBlock } from '@modules/loading-module';

export const ServicesPage: FC = () => {
  const { data: bannerData, isLoading, error } = useServiceCenterBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !bannerData) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: bannerData.id,
    image: { src: bannerData.image, alt: bannerData.title },
    title: bannerData.title,
    description: bannerData.description.replace(/<[^>]*>/g, ''),
  };
 
  return (
    <div className='services-page'>
      <CustomHeroBlock data={heroData} />
      <ProfessionalServicesBlock />
      <TextBlock />
      <ServicesAccordionsBlock />
    </div>
  );
};
