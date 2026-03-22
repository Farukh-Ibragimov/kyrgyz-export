import { guidesData } from './data/guides-data';
import styles from './GuidesBlock.module.scss';
import { Typography } from '@shared/ui';
import { GuideCard } from '@shared/ui/cards/guideCard/view/GuideCard';
import React from 'react';
import { Container } from '@shared/ui/container/view/Container';

export const GuidesBlock: React.FC = () => {
  return (
    <section className={styles.guidesBlock}>
      <Container className={styles.container}>
        <Typography variant='section' className={styles.title}>
          Руководства
        </Typography>

        <div className={styles.cards}>
          {guidesData.map((guide) => (
            <GuideCard
              key={guide.id}
              title={guide.title}
              description={guide.description}
              additionalInfo={guide.additionalInfo}
              className={styles.guideCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
