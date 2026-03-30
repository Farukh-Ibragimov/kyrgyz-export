import styles from './FinancialEconomicBlock.module.scss';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';
import type { StructureItem, Department, StaffCard } from '../../../types/api';

export const FinancialEconomicBlock: React.FC = () => {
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

  // Находим отдел "Финансово-экономический отдел"
  const financialDept = firstSection.departments.find(dept => 
    dept.department === "Финансово-экономический отдел"
  );

  // Не отображаем блок если отдел не найден или нет карточек
  if (!financialDept || financialDept.cards.length === 0) {
    return null;
  }

  return (
    <section className={styles.financialEconomicBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            {financialDept.department}
          </Typography>

          <div className={styles.cardsGrid}>
            {financialDept.cards.slice(0, 3).map((card: StaffCard) => (
              <StructureCard
                key={card.id}
                name={card.title}
                position={card.description.replace(/<[^>]*>/g, '')}
                email={card.email || ''}
                className={styles.staffCard}
              />
            ))}
          </div>

          {financialDept.cards.length > 3 && (
            <div className={styles.viewAllButton}>
              <CustomButton
                color='blue'
                variant='secondary'
                size='md'
                link={`${financialDept.id}`}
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
