import styles from './MarketingInternationalBlock.module.scss';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';
import type { StructureItem, Department, StaffCard } from '../../../types/api';

export const MarketingInternationalBlock: React.FC = () => {
  const { data: structure, isLoading } = useAboutCenterStructure();

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!structure) {
    return null;
  }

  // Находим первую секцию с отделами
  const firstSection = structure.results.find(section => 
    section.departments && section.departments.length > 0
  );

  if (!firstSection) {
    return null;
  }

  // Ищем отдел маркетинга (если есть)
  const marketingDept = firstSection.departments.find(dept => 
    dept.department.includes("маркетинг") || dept.department.includes("международ")
  );

  // Не отображаем блок если отдел не найден
  if (!marketingDept) {
    return null;
  }

  return (
    <section className={styles.marketingInternationalBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            {marketingDept.department}
          </Typography>

          <div className={styles.cardsGrid}>
            {marketingDept.cards.slice(0, 3).map((card: StaffCard) => (
              <StructureCard
                key={card.id}
                name={card.title}
                position={card.description.replace(/<[^>]*>/g, '')}
                email={card.email || ''}
                className={styles.staffCard}
              />
            ))}
          </div>

          {marketingDept.cards.length > 3 && (
            <div className={styles.viewAllButton}>
              <CustomButton
                color='blue'
                variant='secondary'
                size='md'
                link={`${marketingDept.id}`}
                withArrows={false}
                className={styles.moreBtn}
              >
                Подробнее
              </CustomButton>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};
