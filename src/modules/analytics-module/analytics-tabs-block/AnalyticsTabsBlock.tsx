import styles from './AnalyticsTabsBlock.module.scss';
import { AnalyticsFilterKey, AnalyticsTabs } from '@shared/constants/consts';
import { AcademyFilterBar, MultiContainer, ScrollBar } from '@shared/ui';
import { FC, useState } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

interface AnalyticsTabsBlockProps {
  onSelectCategory?: (categoryKey: string) => void;
}

export const AnalyticsTabsBlock: FC<AnalyticsTabsBlockProps> = ({ onSelectCategory }) => {
  const [filter, setActiveTab] = useState<AnalyticsFilterKey>('analytics'); // Используем правильный тип
  const { data: analyticsData } = useAnalyticsFilters();

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId as AnalyticsFilterKey);
    if (onSelectCategory) {
      onSelectCategory(tabId);
    }
  };

  // Transform categories from API format to ScrollBar format
  const categoryTabs = analyticsData?.categories?.map((category: any) => ({
    key: category.name,
    name: category.name,
  })) || [];

  return (
    <div className={styles.academyTabsBlock}>
      <MultiContainer className={styles.container}>
        <div className={styles.mobileFilterBar}>
          <AcademyFilterBar useFilters={useAnalyticsFilters} />
        </div>
        <div className={styles.tabs}>
          <ScrollBar items={categoryTabs} selectedKey={filter} onSelect={handleTabClick} />
        </div>
      </MultiContainer>
    </div>
  );
};
