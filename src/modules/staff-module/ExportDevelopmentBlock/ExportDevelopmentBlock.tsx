import styles from './ExportDevelopmentBlock.module.scss';
import { exportDevelopmentData } from '../data/staff-data';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';

export const ExportDevelopmentBlock: React.FC = () => {
  return (
    <section className={styles.exportDevelopmentBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            Отдел по развитию экспорта
          </Typography>

          <div className={styles.cardsGrid}>
            {exportDevelopmentData.map((staff) => (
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
              link={'exportDevelopment'}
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
