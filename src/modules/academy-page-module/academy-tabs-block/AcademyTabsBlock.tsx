import styles from './AcademyTabsBlock.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Container } from '@shared/ui/container/view/Container';
import React, { useRef } from 'react';
import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar';

interface AcademyTabsBlockProps {
  categoriesData?: {
    categories?: Array<{ id: number; name: string }>;
  };
  selectedCategory?: string | null;
  onSelectCategory?: (categoryKey: string | null) => void;
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApply?: (next: Record<string, string[]>) => void;
  onReset?: () => void;
}

export const AcademyTabsBlock: React.FC<AcademyTabsBlockProps> = ({
  categoriesData,
  selectedCategory,
  onSelectCategory,
  selected,
  onSelectedChange,
  onApply,
  onReset,
}) => {
  const tabsRef = useRef<HTMLDivElement>(null);

  const tabs =
    categoriesData?.categories?.map((category) => ({
      id: category.name,
      label: category.name,
    })) || [];
  const handleTabClick = (tabId: string) => {
    if (!onSelectCategory) return;
    onSelectCategory(tabId === selectedCategory ? null : tabId);
  };

  return (
    <section className={styles.academyTabsBlock}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.mobileFilterIcon}>
            <AcademyFilterBar
              selected={selected}
              onSelectedChange={onSelectedChange}
              onApply={onApply}
              onReset={onReset}
            />
          </div>
          <div className={styles.tabsWrapper}>
            <div className={styles.tabs} ref={tabsRef}>
              {tabs.map((tab) => (
                <CustomButton
                  key={tab.id}
                  color='blue'
                  variant={selectedCategory === tab.id ? 'primary' : 'secondary'}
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