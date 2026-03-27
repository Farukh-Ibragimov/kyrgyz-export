import styles from './ServicesAccordionsBlock.module.scss';
import { useServiceCenterSection } from '@hooks/useServicesCenter';
import { Accordion } from '@shared/ui/accordion/view/Accordion';
import React from 'react';

export const ServicesAccordionsBlock: React.FC = () => {
  const { data: sectionData, isLoading } = useServiceCenterSection();

  if (isLoading) {
    return <div>loading service section...</div>;
  }

  return (
    <section className={styles.servicesAccordions}>
      <div className={styles.container}>
        <div className={styles.accordionsList}>
          {sectionData?.map((service: any) => (
            <Accordion
              key={service.id}
              title={service.title}
              description={service.description?.replace(/<[^>]*>/g, '') || ''}
              className={styles.accordionItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
