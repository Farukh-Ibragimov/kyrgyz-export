import { Goals, History, Leadership, Structure } from '@modules/about-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { LoadingBlock } from '@modules/loading-module';
import { useAboutCenterBanner } from '@hooks/useAboutCenter';
import { FC } from 'react';

export const AboutPage: FC = () => {
  const { data: aboutBanner, isLoading, error } = useAboutCenterBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !aboutBanner) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: aboutBanner.id,
    image: { src: aboutBanner.image, alt: aboutBanner.title },
    title: aboutBanner.title,
    description: aboutBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='about-page'>
      <CustomHeroBlock data={heroData} />
      <History />
      <Goals />
      <Leadership />
      <Structure />
    </div>
  );
};