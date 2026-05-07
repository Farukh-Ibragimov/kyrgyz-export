import { FC, memo, useMemo } from 'react';
import { useUltraFastData } from '../../core/hooks/useUltraFastData';
import { ultraFastCertificationService } from '../../core/services/UltraFastCertificationService';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { CertificationText } from '@modules/certification-module';
import { CertificationButtons } from '@modules/certification-module/certification-buttons/CertificationButtons';
import { CertificationSlider } from '@modules/certification-module/certification-slider/CertificationSlider';

const UltraFastCertificationContent = memo(({ bannerData, certificationsData }: {
  bannerData: any;
  certificationsData: any[];
}) => {
  const heroData = useMemo(() => {
    if (!bannerData) return null;
    return {
      id: bannerData.id,
      image: { src: bannerData.image, alt: bannerData.title },
      title: bannerData.title,
      description: bannerData.description.replace(/<[^>]*>/g, ''),
    };
  }, [bannerData]);

  return (
    <div className='certification-page'>
      <CustomHeroBlock data={heroData} />
      <CertificationText certifications={certificationsData} />
      <CertificationSlider certifications={certificationsData} />
      <CertificationButtons certifications={certificationsData} />
    </div>
  );
});

UltraFastCertificationContent.displayName = 'UltraFastCertificationContent';

export const UltraFastCertificationPage: FC = () => {
  const { data: allData, loading, error } = useUltraFastData(
    'certification-batch',
    {
      immediate: true,
      fallback: null
    }
  );

  if (loading && !allData) {
    return (
      <div className='certification-page'>
        <div style={{ 
          height: '400px', 
          background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
          backgroundSize: '200% 100%',
          animation: 'loading 1.5s infinite',
          marginBottom: '50px'
        }} />
        <div style={{ padding: '20px' }}>
          <div style={{ 
            height: '40px', 
            background: '#f0f0f0', 
            marginBottom: '20px',
            borderRadius: '8px'
          }} />
          <div style={{ 
            height: '200px', 
            background: '#f0f0f0', 
            marginBottom: '20px',
            borderRadius: '8px'
          }} />
          <div style={{ 
            height: '100px', 
            background: '#f0f0f0',
            borderRadius: '8px'
          }} />
        </div>
      </div>
    );
  }

  if (error || !allData) {
    return (
      <div className='certification-page'>
        <div style={{ padding: '50px', textAlign: 'center' }}>
          <h2>Ошибка загрузки</h2>
          <p>Не удалось загрузить данные сертификации</p>
        </div>
      </div>
    );
  }

  const [bannerData, certificationsData] = allData;

  return (
    <UltraFastCertificationContent 
      bannerData={bannerData}
      certificationsData={certificationsData}
    />
  );
};
