import {
  AnalyticsCardsBlock,
  AnalyticsFiltersBlock,
  AnalyticsTabsBlock,
} from '@modules/analytics-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useAnalyticsBanner } from '@hooks/useAnalytics';
import { FC, useState } from 'react';

export const AnalyticsPage: FC = () => {
  const { data: analyticsBanner, isLoading, error } = useAnalyticsBanner();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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

  const handleCategorySelect = (categoryKey: string) => {
    setSelectedCategory(categoryKey);
  };

  return (
    <div className='analytics-page'>
      <CustomHeroBlock data={heroData} />
      <AnalyticsFiltersBlock />
      <AnalyticsTabsBlock onSelectCategory={handleCategorySelect} />
      <AnalyticsCardsBlock selectedCategory={selectedCategory} />
    </div>
  );
};
