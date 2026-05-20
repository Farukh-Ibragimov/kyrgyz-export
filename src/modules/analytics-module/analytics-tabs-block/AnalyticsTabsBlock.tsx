import styles from './AnalyticsTabsBlock.module.scss';
import { ScrollBar } from '@shared/ui';
import { AcademyFilterBar } from '@shared/ui/components';
import { MultiContainer } from '@shared/ui/components';
import { FC } from 'react';
import { useAnalyticsFilters } from '@hooks/useAnalytics';

interface AnalyticsTabsBlockProps {
  selectedCategory?: string | null;
  onSelectCategory?: (categoryKey: string | null) => void;
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (filters: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AnalyticsTabsBlock: FC<AnalyticsTabsBlockProps> = ({
  selectedCategory,
  onSelectCategory,
  selected,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  const { data: analyticsData } = useAnalyticsFilters();
  const handleTabClick = (tabId: string) => {
    if (!onSelectCategory) return;
    onSelectCategory(tabId === selectedCategory ? null : tabId);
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
          <ScrollBar
            items={categoryTabs}
            selectedKey={selectedCategory ?? ''}
            onSelect={handleTabClick}
          />
        </div>
      </MultiContainer>
    </div>
  );
};