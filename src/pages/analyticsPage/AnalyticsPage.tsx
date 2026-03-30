import {
  AnalyticsCardsBlock,
  AnalyticsFiltersBlock,
  AnalyticsTabsBlock,
} from '@modules/analytics-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useAnalyticsBanner } from '@hooks/useAnalytics';
import { FC } from 'react';

export const AnalyticsPage: FC = () => {
  const { data: analyticsBanner, isLoading, error } = useAnalyticsBanner();

  if (isLoading) {
    return <div>Loading analytics...</div>;
  }

  if (error || !analyticsBanner) {
    return <div>Error loading analytics</div>;
  }

  const heroData = {
    id: analyticsBanner.id,
    image: { src: analyticsBanner.image, alt: analyticsBanner.title },
    title: analyticsBanner.title,
    description: analyticsBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='analytics-page'>
      <CustomHeroBlock data={heroData} />
      <AnalyticsFiltersBlock />
      <AnalyticsTabsBlock />
      <AnalyticsCardsBlock />
    </div>
  );
};
