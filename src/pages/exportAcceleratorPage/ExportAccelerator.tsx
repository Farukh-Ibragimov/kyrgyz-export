import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExportAccelerator, LinksBlockAccelerator } from '@modules/export-accelerator-block';
import { ImageSlider } from '@shared/ui/components';
import { useExportAcceleratorBanner, useExportAccelerator } from '@hooks/useExportAccelerator';
import { LoadingBlock } from '@modules/loading-module';

export const ExportAcceleratorPage: FC = () => {
  const { data: acceleratorBanner, isLoading: isBannerLoading, error: bannerError } = useExportAcceleratorBanner();
  const { data: sections, isLoading: isSectionsLoading, error: sectionsError } = useExportAccelerator();

  if (isBannerLoading || isSectionsLoading) {
    return <LoadingBlock />;
  }

  if (bannerError || sectionsError || !acceleratorBanner) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: acceleratorBanner.id,
    image: { src: acceleratorBanner.image, alt: acceleratorBanner.title },
    title: acceleratorBanner.title,
    description: acceleratorBanner.description.replace(/<[^>]*>/g, ''),
  };

  const images = sections?.flatMap((section: any) => 
    section.images?.map((img: any) => img.image) || []
  ) || [];

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <ExportAccelerator />
      {images.length > 0 && <ImageSlider images={images} />}
      <LinksBlockAccelerator />
    </>
  );
};
