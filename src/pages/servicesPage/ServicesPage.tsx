import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ProfessionalServicesBlock, ServicesAccordionsBlock } from '@modules/services-page-module';
import { TextBlock } from '@modules/services-page-module/TextBlock/TextBlock';
import { useServiceCenterBanner } from '@shared/hooks/useMainPageData';

export const ServicesPage = () => {
  const { data: bannerData, isLoading } = useServiceCenterBanner();

  if (isLoading) {
    return <div>loading banner</div>;
  }

  return (
    <div className='services-page'>
      <CustomHeroBlock data={bannerData} />
      <ProfessionalServicesBlock />
      <TextBlock />
      <ServicesAccordionsBlock />
    </div>
  );
};
