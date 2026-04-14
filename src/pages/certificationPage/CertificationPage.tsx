import { CertificationText } from '@modules/certification-module';
import { CertificationButtons } from '@modules/certification-module/certification-buttons/CertificationButtons';
import { CertificationSlider } from '@modules/certification-module/certification-slider/CertificationSlider';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useCertificationBanner } from '@hooks/useCertification';
import { FC, memo, useMemo } from 'react';

const CertificationPageContent = memo(({ heroData }: { heroData: any }) => (
  <div className='certification-page'>
    <CustomHeroBlock data={heroData} />
    <CertificationText />
    <CertificationSlider />
    <CertificationButtons />
  </div>
));

CertificationPageContent.displayName = 'CertificationPageContent';

export const CertificationPage: FC = () => {
  const { data: certificationBanner, isLoading, error } = useCertificationBanner();

  const heroData = useMemo(() => {
    if (!certificationBanner) return null;
    return {
      id: certificationBanner.id,
      image: { src: certificationBanner.image, alt: certificationBanner.title },
      title: certificationBanner.title,
      description: certificationBanner.description.replace(/<[^>]*>/g, ''),
    };
  }, [certificationBanner]);

  if (isLoading) {
    return <div>Loading certification...</div>;
  }

  if (error || !certificationBanner || !heroData) {
    return <div>Error loading certification</div>;
  }

  return <CertificationPageContent heroData={heroData} />;
};
