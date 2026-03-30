import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { RepresentativeOffices, TradeHousesBlock } from '@modules/trade-houses-page-module';
import { useTradingHouseBanner } from '@hooks/useTradingHouses';

export const TradeHousesPage: FC = () => {
  const { data: bannerData, isLoading, error } = useTradingHouseBanner();

  if (isLoading) {
    return <div>Loading...</div>;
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
    <div className='trade-houses-page'>
      <CustomHeroBlock data={heroData} />
      <TradeHousesBlock />
      <RepresentativeOffices />
    </div>
  );
};
