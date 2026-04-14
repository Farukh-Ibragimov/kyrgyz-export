import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';
import { useCertification } from '@hooks/useCertification';
import { FC, memo, useMemo } from 'react';

const CertificationSliderContent = memo(({ sliderImg }: { sliderImg: string[] }) => (
  <ImageSlider images={sliderImg} />
));

CertificationSliderContent.displayName = 'CertificationSliderContent';

export const CertificationSlider: FC = () => {
  const { data: certificationData, isLoading, error } = useCertification();

  const sliderImg = useMemo(() => {
    if (!certificationData) return [];
    const certification = Array.isArray(certificationData) ? certificationData[0] : (certificationData as any)?.results?.[0];
    return certification?.images && certification.images.length > 0 ? certification.images.map((img: any) => img.image) : [];
  }, [certificationData]);

  if (isLoading) {
    return <div>Loading slider...</div>;
  }

  if (error || !certificationData || sliderImg.length === 0) {
    return <div>Error loading slider</div>;
  }

  return <CertificationSliderContent sliderImg={sliderImg} />;
};
