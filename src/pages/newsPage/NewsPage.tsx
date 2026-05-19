import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { NewsList } from '@modules/news-block';
import { useNews, useNewsBanner } from '@hooks/useNews';
import { LoadingBlock } from '@modules/loading-module';

export const NewsPage: FC = () => {
  const { data: newsData, isLoading: isNewsLoading } = useNews();
  const { data: bannerData, isLoading: isBannerLoading } = useNewsBanner();

  if (isNewsLoading || isBannerLoading) {
    return <LoadingBlock />;
  }

  if (!newsData || !bannerData) {
    return <div>Error loading news</div>;
  }

  const heroData = {
    id: bannerData.id,
    image: { src: bannerData.image, alt: bannerData.title },
    title: bannerData.title,
    description: bannerData.description.replace(/<[^>]*>/g, ''),
  };

  const transformedNews = newsData.results.map((item: any, index: number) => {
    return {
      id: item.id || item.pk || index + 1,
      title: item.title,
      description: item.description,
      fullDesc: item.description,
      date: item.date,
      images: item.images?.map((img: any) => img.image) || [],
      category: item.category?.toLowerCase() || 'announcements',
      sector: item.category,
    };
  });

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <NewsList news={transformedNews} />
    </>
  );
};
