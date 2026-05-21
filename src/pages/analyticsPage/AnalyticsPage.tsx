import {
  AnalyticsCardsBlock,
  AnalyticsFiltersBlock,
  AnalyticsTabsBlock,
} from '@modules/analytics-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { LoadingBlock } from '@modules/loading-module';
import { useAnalytics, useAnalyticsBanner } from '@hooks/useAnalytics';
import { FC, useMemo, useState } from 'react';

const FIELD_MAP: Record<string, string> = {
  products: 'products',
  countries: 'country',
  years: 'year',
};

export const AnalyticsPage: FC = () => {
  const { data: analyticsBanner, isLoading, error } = useAnalyticsBanner();
  const { data: analyticsData } = useAnalytics();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [appliedFilters, setAppliedFilters] = useState<Record<string, string[]>>({});

  const filteredData = useMemo(() => {
    if (!analyticsData?.results) return null;
    const activeKeys = Object.keys(appliedFilters).filter(
      (k) => (appliedFilters[k] || []).length > 0,
    );
    if (activeKeys.length === 0) return null;

    const results = analyticsData.results.filter((item: any) => {
      return activeKeys.every((key) => {
        const values = appliedFilters[key];
        const field = FIELD_MAP[key] || key;
        const itemValue = item[field];
        if (itemValue === undefined || itemValue === null) return false;
        return values.some((v) => String(itemValue).toLowerCase() === String(v).toLowerCase());
      });
    });

    return { ...analyticsData, results, count: results.length };
  }, [analyticsData, appliedFilters]);

  if (isLoading) return <LoadingBlock />;
  if (error || !analyticsBanner) return <div>Error loading analytics</div>;

  const heroData = {
    id: analyticsBanner.id,
    image: { src: analyticsBanner.image, alt: analyticsBanner.title },
    title: analyticsBanner.title,
    description: analyticsBanner.description.replace(/<[^>]*>/g, ''),
  };

  const handleCategorySelect = (categoryKey: string | null) => setSelectedCategory(categoryKey);
  const handleApply = (next: Record<string, string[]>) => setAppliedFilters(next);
  const handleReset = () => {
    setSelected({});
    setAppliedFilters({});
  };

  const hasApplied = Object.values(appliedFilters).some((v) => v && v.length > 0);

  return (
    <div className='analytics-page'>
      <CustomHeroBlock data={heroData} />
      <AnalyticsFiltersBlock
        selected={selected}
        onSelectedChange={setSelected}
        onApply={handleApply}
        onReset={handleReset}
      />
      <AnalyticsTabsBlock
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
        selected={selected}
        onSelectedChange={setSelected}
        onApply={handleApply}
        onReset={handleReset}
      />
      <AnalyticsCardsBlock
        selectedCategory={selectedCategory}
        filteredData={hasApplied ? filteredData : null}
        isLoading={false}
      />
    </div>
  );
};