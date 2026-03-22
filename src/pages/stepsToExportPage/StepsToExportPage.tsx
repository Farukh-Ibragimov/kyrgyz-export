import { CustomHeroBlock } from '@modules/custom-hero-block';
import {
  ExportStepsBlock,
  GuidesBlock,
  PdfSlider,
  ReviewsBlock,
} from '@modules/steps-to-export-page-module';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const StepsToExportPage: FC = () => {
  return (
    <div className='steps-to-export-page'>
      <CustomHeroBlock data={DataHeroBlock.steps} />
      <ExportStepsBlock />
      <ReviewsBlock />
      <GuidesBlock />
      <PdfSlider />
    </div>
  );
};
