import { CertificationText } from '@modules/certification-module';
import { CertificationButtons } from '@modules/certification-module/certification-buttons/CertificationButtons';
import { CertificationSlider } from '@modules/certification-module/certification-slider/CertificationSlider';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useCertificationBanner } from '@shared/hooks/useMainPageData';
import { FC } from 'react';

export const CertificationPage: FC = () => {
  const { data: certificationBanner, isLoading, error } = useCertificationBanner();

  if (isLoading) {
    return <div>Loading certification...</div>;
  }

  if (error || !certificationBanner) {
    return <div>Error loading certification</div>;
  }

  const heroData = {
    image: { src: certificationBanner.image, alt: certificationBanner.title },
    title: certificationBanner.title,
    description: certificationBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='certification-page'>
      <CustomHeroBlock data={heroData} />
      <CertificationText />
      <CertificationSlider />
      <CertificationButtons />
    </div>
  );
};
