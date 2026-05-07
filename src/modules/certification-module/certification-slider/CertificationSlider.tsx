import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';
import { useCertification } from '@hooks/useCertification';
import { FC, memo, useMemo } from 'react';

interface CertificationSliderProps {
  certifications?: any[];
}

const CertificationSliderContent = memo(({ sliderImg }: { sliderImg: string[] }) => (
  <ImageSlider images={sliderImg} />
));

CertificationSliderContent.displayName = 'CertificationSliderContent';

export const CertificationSlider: FC<CertificationSliderProps> = ({ certifications: propCertifications }) => {
  const { data: hookCertificationData, isLoading, error } = useCertification();
  
  const certificationData = propCertifications || hookCertificationData;

  const sliderImg = useMemo(() => {
    if (!certificationData) return [];
    const certification = Array.isArray(certificationData) ? certificationData[0] : (certificationData as any)?.results?.[0];
    return certification?.images && certification.images.length > 0 ? certification.images.map((img: any) => img.image) : [];
  }, [certificationData]);

  if (isLoading && !propCertifications) {
    return <div>Loading slider...</div>;
  }

  if (error || !certificationData || sliderImg.length === 0) {
    return <div>Error loading slider</div>;
  }

  return <CertificationSliderContent sliderImg={sliderImg} />;
};
