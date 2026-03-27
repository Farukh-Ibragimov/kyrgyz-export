import styles from './GuidesBlock.module.scss';
import { Typography } from '@shared/ui';
import { GuideCard } from '@shared/ui/cards/guideCard/view/GuideCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';
import { useManuals } from '@hooks/useStepsExporting';
import type { Manual } from '../../../types/api';

export const GuidesBlock: React.FC = () => {
  const { data: manualsData, isLoading } = useManuals();

  if (isLoading) {
    return <div>Loading guides...</div>;
  }

  if (!manualsData) {
    return null;
  }

  return (
    <section className={styles.guidesBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Руководства
        </Typography>

        <div className={styles.cards}>
          {manualsData.map((guide: Manual) => (
            <GuideCard
              key={guide.id}
              title={guide.title}
              description="PDF Руководство"
              additionalInfo=""
              className={styles.guideCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
