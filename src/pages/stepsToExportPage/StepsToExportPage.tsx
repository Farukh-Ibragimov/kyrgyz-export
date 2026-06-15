import { CustomHeroBlock } from '@modules/custom-hero-block';
import {
  ExportStepsBlock,
  GuidesBlock,
  PdfSlider,
  ReviewsBlock,
} from '@modules/steps-to-export-page-module';
import { FC } from 'react';
import { useStepsExportingBanner } from '@hooks/useStepsExporting';
import { LoadingBlock } from '@modules/loading-module';

export const StepsToExportPage: FC = () => {
  const { data: bannerData, isLoading, error } = useStepsExportingBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !bannerData) {
    return <div>Error loading banner</div>;
  }

  const heroData = {
    id: bannerData.id,
    image: { src: bannerData.image, alt: bannerData.title },
    title: bannerData.title,
    description: bannerData.description.replace(/<[^>]*>/g, ''),
  };
 
  return (
    <div className='steps-to-export-page'>
      <CustomHeroBlock data={heroData} />
      <ExportStepsBlock />
      <ReviewsBlock />
      <GuidesBlock />
      <PdfSlider />
    </div>
  );
};
