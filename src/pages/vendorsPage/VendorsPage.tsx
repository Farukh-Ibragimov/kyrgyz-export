import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { VendorsList } from '@modules/vendors-page-module';
import { useServiceProviderBanner } from '@hooks/useServiceProviders';
import { LoadingBlock } from '@modules/loading-module';

export const VendorsPage: FC = () => {
  const { data: bannerData, isLoading, error } = useServiceProviderBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !bannerData) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: bannerData.id,
    image: { src: bannerData.image, alt: bannerData.title },
    title: bannerData.title,
    description: bannerData.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <VendorsList />
    </>
  );
};
