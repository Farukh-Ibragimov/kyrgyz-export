import styles from './DepartmentsBlock.module.scss';
import { leadershipData } from '../data/staff-data';
import { Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const DepartmentsBlock: React.FC = () => {
  return (
    <section className={styles.departmentsBlock}>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />

        <Typography variant='h2' className={styles.mainTitle}>
          Основные отделы и их роли в работе Центра «Кыргыз Экспорт»
        </Typography>

        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            Руководство и административный отдел
          </Typography>

          <div className={styles.cardsGrid}>
            {leadershipData.map((staff) => (
              <StructureCard
                key={staff.id}
                name={staff.name}
                position={staff.position}
                email={staff.email}
                className={styles.staffCard}
              />
            ))}
          </div>

          <div className={styles.viewAllButton}>
            <CustomButton
              color='blue'
              variant='secondary'
              size='md'
              link={`leadership`}
              withArrows={false}
              className={styles.moreBtn}
            >
              Подробнее
            </CustomButton>
          </div>
        </div>
      </Container>
    </section>
  );
};
