import { CustomHeroBlock } from '@modules/custom-hero-block';
import { PartnersList } from '@modules/partners-module/partners-list/PartnersList';
import { DataHeroBlock } from '@shared/constants/consts';

export const PartnersPage = () => {
  return (
    <div className='partners-page'>
      <CustomHeroBlock data={DataHeroBlock.partners} />
      <PartnersList />
    </div>
  );
};
