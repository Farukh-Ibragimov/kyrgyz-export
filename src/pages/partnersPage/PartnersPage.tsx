import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { PartnersList } from '@modules/partners-module/partners-list/PartnersList';
import { usePartnersBanner } from '@hooks/usePartners';
import { LoadingBlock } from '@modules/loading-module';

export const PartnersPage: FC = () => {
  const { data: partnersBanner, isLoading, error } = usePartnersBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !partnersBanner) {
    return <div>Error loading partners</div>;
  }

  const heroData = {
    id: partnersBanner.id,
    image: { src: partnersBanner.image, alt: partnersBanner.title },
    title: partnersBanner.title,
    description: partnersBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='partners-page'>
      <CustomHeroBlock data={heroData} />
      <PartnersList />
    </div>
  );
};
