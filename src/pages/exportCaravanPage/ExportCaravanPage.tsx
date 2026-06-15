import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { YearEventsBlock } from '@modules/export-caravan-module';
import { useExportCaravanBanner } from '@hooks/useExportCaravan';
import { LoadingBlock } from '@modules/loading-module';

export const ExportCaravanPage: FC = () => {
  const { data: caravanBanner, isLoading, error } = useExportCaravanBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !caravanBanner) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: caravanBanner.id,
    image: { src: caravanBanner.image, alt: caravanBanner.title },
    title: caravanBanner.title,
    description: caravanBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='export-caravan-page'>
      <CustomHeroBlock data={heroData} />
      <YearEventsBlock />
    </div>
  );
};
