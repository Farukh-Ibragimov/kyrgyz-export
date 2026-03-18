import { CertificationText } from '@modules/certification-module';
import { CertificationButtons } from '@modules/certification-module/certification-buttons/CertificationButtons';
import { CertificationSlider } from '@modules/certification-module/certification-slider/CertificationSlider';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { DataHeroBlock } from '@shared/constants/consts';

export const CertificationPage = () => {
  return (
    <div className='certification-page'>
      <CustomHeroBlock data={DataHeroBlock.certification} />
      <CertificationText />
      <CertificationSlider />
      <CertificationButtons />
    </div>
  );
};
