import { FC } from 'react';
import { Assistance } from '@modules/assistance-for-exporters/view/Assistance';
import { DataHeroBlock, helpTradeHouses } from '@shared/constants/consts';
import { CustomHeroBlock } from '@modules/custom-hero-block';

export const AssistForHelpersPage: FC = () => {
  return (
    <>
      <CustomHeroBlock data={DataHeroBlock.helpForExp} />
      <Assistance tradeHouses={helpTradeHouses} />
    </>
  );
};
