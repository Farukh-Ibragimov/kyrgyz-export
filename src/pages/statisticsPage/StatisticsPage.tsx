import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { LinksBlock, StatisticsDescription } from '@modules/statistics-hero-block';
import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';
import { useStatisticsBanner, useStatistics, useStatisticsLinks } from '@hooks/useStatistics';
import { LoadingBlock } from '@modules/loading-module';

export const StatisticsPage: FC = () => {
  const { data: banner, isLoading: isBannerLoading } = useStatisticsBanner();
  const { data: statistics, isLoading: isStatsLoading } = useStatistics();
  const { data: links, isLoading: isLinksLoading } = useStatisticsLinks();

  if (isBannerLoading || isStatsLoading || isLinksLoading) {
    return <LoadingBlock />;
  }

  const heroData = banner ? {
    id: banner.id,
    image: { src: banner.image, alt: banner.title },
    title: banner.title,
    description: banner.description?.replace(/<[^>]*>/g, '') || '',
  } : null;

  const sliderImages = statistics?.flatMap((section: any) => 
    section.images?.map((img: any) => img.image) || []
  ) || [];

  const videoUrl = statistics?.[0]?.video;

  return (
    <div className='statistics-page'>
      {heroData && <CustomHeroBlock data={heroData} />}
      <StatisticsDescription 
        sections={statistics || []} 
        videoUrl={videoUrl}
      />
      {sliderImages.length > 0 && <ImageSlider images={sliderImages} />}
      <LinksBlock links={links || []} />
    </div>
  );
};
