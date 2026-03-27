import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { PartnersList } from '@modules/partners-module/partners-list/PartnersList';
import { usePartnersBanner } from '@hooks/usePartners';

export const PartnersPage: FC = () => {
  const { data: partnersBanner, isLoading, error } = usePartnersBanner();

  if (isLoading) {
    return <div>Loading partners...</div>;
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
