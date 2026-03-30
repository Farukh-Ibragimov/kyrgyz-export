import styles from './ExportDevelopmentBlock.module.scss';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import type { StructureItem, Department, StaffCard } from '../../../types/api';

export const ExportDevelopmentBlock: React.FC = () => {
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

  // Находим отдел "Отдел по развитию экспорта"
  const exportDevDept = firstSection.departments.find(dept => 
    dept.department === "Отдел по развитию экспорта"
  );

  // Не отображаем блок если отдел не найден или нет карточек
  if (!exportDevDept || exportDevDept.cards.length === 0) {
    return null;
  }

  return (
    <section className={styles.exportDevelopmentBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            {exportDevDept.department}
          </Typography>

          <div className={styles.cardsGrid}>
            {exportDevDept.cards.slice(0, 3).map((card: StaffCard) => (
              <StructureCard
                key={card.id}
                name={card.title}
                position={card.description.replace(/<[^>]*>/g, '')}
                email={card.email || ''}
                className={styles.staffCard}
              />
            ))}
          </div>

          {exportDevDept.cards.length > 3 && (
            <div className={styles.viewAllButton}>
              <CustomButton
                color='blue'
                variant='secondary'
                size='md'
                link={`${exportDevDept.id}`}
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
