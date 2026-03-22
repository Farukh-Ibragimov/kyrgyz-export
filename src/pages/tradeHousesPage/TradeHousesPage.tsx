import { CustomHeroBlock } from '@modules/custom-hero-block';
import { RepresentativeOffices, TradeHousesBlock } from '@modules/trade-houses-page-module';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const TradeHousesPage: FC = () => {
  return (
    <div className='trade-houses-page'>
      <CustomHeroBlock data={DataHeroBlock.trade} />
      <TradeHousesBlock />
      <RepresentativeOffices />
    </div>
  );
};
