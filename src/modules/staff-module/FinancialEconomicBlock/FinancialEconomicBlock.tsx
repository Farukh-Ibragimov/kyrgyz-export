import styles from './FinancialEconomicBlock.module.scss';
import { financialEconomicData } from '../data/staff-data';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';

export const FinancialEconomicBlock: React.FC = () => {
  return (
    <section className={styles.financialEconomicBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            Финансово-экономический отдел
          </Typography>

          <div className={styles.cardsGrid}>
            {financialEconomicData.map((staff) => (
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
              link={'financialEconomic'}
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
