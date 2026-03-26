import { CustomHeroBlock } from '@modules/custom-hero-block';
import { RepresentativeOffices, TradeHousesBlock } from '@modules/trade-houses-page-module';
import { useTradingHouseBanner } from '@shared/hooks/useMainPageData';
import { FC } from 'react';

export const TradeHousesPage: FC = () => {
  const { data: bannerData, isLoading } = useTradingHouseBanner();

  if (isLoading || !bannerData) {
    return <div>banner loading...</div>;
  }

  return (
    <div className='trade-houses-page'>
      <CustomHeroBlock data={bannerData} />
      <TradeHousesBlock />
      <RepresentativeOffices />
    </div>
  );
};
