import {
  ExportStepsBlock,
  GuidesBlock,
  PdfSlider,
  ReviewsBlock,
  StepsHero,
} from '@modules/steps-to-export-page-module';
import { FC } from 'react';

export const StepsToExportPage: FC = () => {
  return (
    <div className='steps-to-export-page'>
      <StepsHero />
      <ExportStepsBlock />
      <ReviewsBlock />
      <GuidesBlock />
      <PdfSlider />
    </div>
  );
};
