import { VendorsHero, VendorsList } from '@modules/vendors-page-module';
import { FC } from 'react';

export const VendorsPage: FC = () => {
  return (
    <>
      <VendorsHero />
      <VendorsList />
    </>
  );
};
