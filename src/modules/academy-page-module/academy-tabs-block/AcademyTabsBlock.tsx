import styles from './AcademyTabsBlock.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import React, { useRef, useState } from 'react';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';

interface AcademyTabsBlockProps {
  categoriesData?: {
    categories?: Array<{ id: number; name: string }>;
  };
  onApply?: (filters: Record<string, string>) => void;
}

export const AcademyTabsBlock: React.FC<AcademyTabsBlockProps> = ({ categoriesData, onApply }) => {
  const [activeTab, setActiveTab] = useState<string>('instrument');
  const tabsRef = useRef<HTMLDivElement>(null);

  const tabs = [
    ...(categoriesData?.categories?.map((category) => ({
      id: category.name,
      label: category.name,
    })) || []),
  ];
  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <section className={styles.academyTabsBlock}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.mobileFilterIcon}>
            <AcademyFilterBar onApply={onApply} />
          </div>
          <div className={styles.tabsWrapper}>
            <div className={styles.tabs} ref={tabsRef}>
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
          </div>
        </div>
      </Container>
    </section>
  );
};
