import styles from './MarketingInternationalBlock.module.scss';
import { marketingInternationalData } from '../data/staff-data';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { Typography } from '@shared/ui';

export const MarketingInternationalBlock: React.FC = () => {
  return (
    <section className={styles.marketingInternationalBlock}>
      <Container className={styles.container}>
        <div className={styles.departmentSection}>
          <Typography variant='h6' className={styles.departmentTitle}>
            Отдел маркетинга и международных связей
          </Typography>

          <div className={styles.cardsGrid}>
            {marketingInternationalData.map((staff) => (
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
              link={'marketingInternational'}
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
