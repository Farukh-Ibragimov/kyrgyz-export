import { CertificationHero, CertificationText } from '@modules/certification-module';
import { CertificationButtons } from '@modules/certification-module/certification-buttons/CertificationButtons';
import { CertificationSlider } from '@modules/certification-module/certification-slider/CertificationSlider';

export const CertificationPage = () => {
  return (
    <div className='certification-page'>
      <CertificationHero />
      <CertificationText />
      <CertificationSlider />
      <CertificationButtons />
    </div>
  );
};
