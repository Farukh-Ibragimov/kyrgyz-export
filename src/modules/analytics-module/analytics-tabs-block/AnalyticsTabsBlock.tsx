import styles from './AnalyticsTabsBlock.module.scss';
import { AnalyticsFilterKey, AnalyticsTabs } from '@shared/constants/consts';
import { AcademyFilterBar, MultiContainer, ScrollBar } from '@shared/ui';
import { FC, useState } from 'react';

export const AnalyticsTabsBlock: FC = () => {
  const [filter, setActiveTab] = useState<AnalyticsFilterKey>('analytics'); // Используем правильный тип

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId as AnalyticsFilterKey);
  };

  return (
    <div className={styles.academyTabsBlock}>
      <MultiContainer className={styles.container}>
        <div className={styles.mobileFilterBar}>
          <AcademyFilterBar />
        </div>
        <div className={styles.tabs}>
          <ScrollBar items={AnalyticsTabs} selectedKey={filter} onSelect={handleTabClick} />
        </div>
      </MultiContainer>
    </div>
  );
};
