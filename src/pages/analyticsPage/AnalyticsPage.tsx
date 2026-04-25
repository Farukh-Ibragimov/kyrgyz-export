import {
  AnalyticsCardsBlock,
  AnalyticsFiltersBlock,
  AnalyticsTabsBlock,
} from '@modules/analytics-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useAnalyticsBanner, useAnalyticsFiltered } from '@hooks/useAnalytics';
import { FC, useState } from 'react';

export const AnalyticsPage: FC = () => {
  const { data: analyticsBanner, isLoading, error } = useAnalyticsBanner();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<Record<string, string> | null>(null);
  
  const { data: filteredAnalyticsData, isLoading: isFilteredLoading } = useAnalyticsFiltered(activeFilters);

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

  const handleFiltersApply = (filters: Record<string, string>) => {
    setActiveFilters(Object.keys(filters).length > 0 ? filters : null);
  };

  return (
    <div className='analytics-page'>
      <CustomHeroBlock data={heroData} />
      <AnalyticsFiltersBlock onApply={handleFiltersApply} />
      <AnalyticsTabsBlock onSelectCategory={handleCategorySelect} onApply={handleFiltersApply} />
      <AnalyticsCardsBlock 
        selectedCategory={selectedCategory} 
        filteredData={(activeFilters && filteredAnalyticsData) ? filteredAnalyticsData : null}
        isLoading={isFilteredLoading}
      />
    </div>
  );
};
