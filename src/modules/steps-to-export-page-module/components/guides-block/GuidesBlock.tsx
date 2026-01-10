import { guidesData } from './data/guides-data';
import styles from './GuidesBlock.module.scss';
import { GuideCard } from '@shared/ui/cards/guideCard/view/GuideCard';
import React from 'react';

export const GuidesBlock: React.FC = () => {
  return (
    <section className={styles.guidesBlock}>
      <div className={styles.container}>
        <h2 className={styles.title}>Руководства</h2>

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
      </div>
    </section>
  );
};
