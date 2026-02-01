import styles from './AnalyticsTabsBlock.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import React, { useState } from 'react';

export const AnalyticsTabsBlock: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('analytics');

  const tabs = [
    { id: 'analytics', label: 'Аналитика' },
    { id: 'profiles', label: 'Профили рынков' },
    { id: 'roadmap', label: 'Страновой путеводитель' },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <section className={styles.academyTabsBlock}>
      <Container className={styles.container}>
        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <CustomButton
              key={tab.id}
              color='blue'
              variant={activeTab === tab.id ? 'primary' : 'secondary'}
              size='md'
              onClick={() => handleTabClick(tab.id)}
              className={styles.tabButton}
              withArrows={false}
            >
              {tab.label}
            </CustomButton>
          ))}
        </div>
      </Container>
    </section>
  );
};
