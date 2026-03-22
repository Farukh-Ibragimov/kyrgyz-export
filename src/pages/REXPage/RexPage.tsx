import { CustomHeroBlock } from '@modules/custom-hero-block';
import { RexInfo } from '@modules/rex-page-module';
import { DataHeroBlock } from '@shared/constants/consts';
import { FC } from 'react';

export const RexPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.rex} />
      <RexInfo />
    </>
  );
};
