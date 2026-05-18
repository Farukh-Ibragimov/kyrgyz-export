import styles from './AnalyticsTabsBlock.module.scss';
import { AnalyticsFilterKey } from '@shared/constants/consts';
import { ScrollBar } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/components';
import { MultiContainer } from '@shared/ui/components';
import { FC, useState } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

interface AnalyticsTabsBlockProps {
  onSelectCategory?: (categoryKey: string) => void;
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AnalyticsTabsBlock: FC<AnalyticsTabsBlockProps> = ({
  onSelectCategory,
  selected,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  const [filter, setActiveTab] = useState<AnalyticsFilterKey>('analytics');
  const { data: analyticsData } = useAnalyticsFilters();

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId as AnalyticsFilterKey);
    if (onSelectCategory) {
      onSelectCategory(tabId);
    }
  };

  const categoryTabs =
    analyticsData?.categories?.map((category: any) => ({
      key: category.name,
      name: category.name,
    })) || [];

  return (
    <div className={styles.academyTabsBlock}>
      <MultiContainer className={styles.container}>
        <div className={styles.mobileFilterBar}>
          <AcademyFilterBar
            useFilters={useAnalyticsFilters}
            selected={selected}
            onSelectedChange={onSelectedChange}
            onApply={onApply}
            onReset={onReset}
          />
        </div>
        <div className={styles.tabs}>
          <ScrollBar items={categoryTabs} selectedKey={filter} onSelect={handleTabClick} />
        </div>
      </MultiContainer>
    </div>
  );
};