import styles from './AcademyTabsBlock.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import React, { useState } from 'react';

export const AcademyTabsBlock: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('instrument');

  const tabs = [
    { id: 'instrument', label: 'Инструменты торгового анализа' },
    { id: 'exhibition', label: 'Участие в торговой выставке' },
    { id: 'commerce', label: 'Электронная коммерция' },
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
