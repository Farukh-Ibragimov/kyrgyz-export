import styles from './AnalyticsTabsBlock.module.scss';
import { AnalyticsFilterKey, AnalyticsTabs } from '@shared/constants/consts';
import { AcademyFilterBar, MultiContainer, ScrollBar } from '@shared/ui';
import { FC, useState } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

export const AnalyticsTabsBlock: FC = () => {
  const [filter, setActiveTab] = useState<AnalyticsFilterKey>('analytics'); // Используем правильный тип
  const { data: analyticsData } = useAnalyticsFilters();

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId as AnalyticsFilterKey);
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
          <AcademyFilterBar />
        </div>
        <div className={styles.tabs}>
          <ScrollBar items={categoryTabs} selectedKey={filter} onSelect={handleTabClick} />
        </div>
      </MultiContainer>
    </div>
  );
};
