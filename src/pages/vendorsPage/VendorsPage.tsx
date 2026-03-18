import { CustomHeroBlock } from '@modules/custom-hero-block';
import { VendorsList } from '@modules/vendors-page-module';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const VendorsPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.vendors} />
      <VendorsList />
    </>
  );
};
