import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';
import { useCertification } from '@hooks/useCertification';
import { FC } from 'react';

export const CertificationSlider: FC = () => {
  const { data: certificationData, isLoading, error } = useCertification();

  if (isLoading) {
    return <div>Loading slider...</div>;
  }

  if (error || !certificationData) {
    return <div>Error loading slider</div>;
  }

  const certification = Array.isArray(certificationData) ? certificationData[0] : (certificationData as any)?.results?.[0];

  // Используем изображения из API или запасные изображения
  const sliderImg =
    certification?.images && certification.images.length > 0
      ? certification.images.map((img: any) => img.image)
      : [
          'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
          'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
          'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
        ];

  return <ImageSlider images={sliderImg} />;
};
