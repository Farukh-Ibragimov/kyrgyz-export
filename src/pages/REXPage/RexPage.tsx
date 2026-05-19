import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { RexInfo } from '@modules/rex-page-module';
import { useRexBanner } from '@hooks/useRex';
import { LoadingBlock } from '@modules/loading-module';

export const RexPage: FC = () => {
  const { data: rexBanner, isLoading, error } = useRexBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !rexBanner) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: rexBanner.id,
    image: { src: rexBanner.image, alt: rexBanner.title },
    title: rexBanner.title,
    description: rexBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <RexInfo />
    </>
  );
};
