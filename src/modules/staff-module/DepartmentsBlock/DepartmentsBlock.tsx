import styles from './DepartmentsBlock.module.scss';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';
import { Link } from 'react-router-dom';
import type { StructureItem, Department, StaffCard } from '../../../types/api';

export const DepartmentsBlock: React.FC = () => {
  const { data: structure, isLoading } = useAboutCenterStructure();

  if (isLoading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!structure) {
    return null;
  }

  // Находим только первую секцию с отделами
  const firstSection = structure.results.find(section => 
    section.departments && section.departments.length > 0
  );

  if (!firstSection) {
    return null;
  }

  return (
    <section className={styles.departmentsBlock}>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />

        <Typography variant='h2' className={styles.mainTitle}>
          {firstSection.title}
        </Typography>

        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            {firstSection.departments[0].department}
          </Typography>

          <div className={styles.cardsGrid}>
            {firstSection.departments[0].cards.slice(0, 3).map((card: StaffCard) => (
              <StructureCard
                key={card.id}
                name={card.title}
                position={card.description.replace(/<[^>]*>/g, '')}
                email={card.email || ''}
                className={styles.staffCard}
              />
            ))}
          </div>

          {firstSection.departments[0].cards.length > 3 && (
            <div className={styles.viewAllButton}>
              <CustomButton
                color='blue'
                variant='secondary'
                size='md'
                link={`${firstSection.departments[0].id}`}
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
