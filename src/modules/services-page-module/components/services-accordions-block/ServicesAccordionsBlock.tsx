import { servicesData } from './data/services-data';
import styles from './ServicesAccordionsBlock.module.scss';
import { Accordion } from '@shared/ui/accordion/view/Accordion';
import React from 'react';

export const ServicesAccordionsBlock: React.FC = () => {
  return (
    <section className={styles.servicesAccordions}>
      <div className={styles.container}>
        <div className={styles.accordionsList}>
          {servicesData.map((service) => (
            <Accordion
              key={service.id}
              title={service.title}
              content={service.content}
              //   defaultOpened={service.defaultOpened}
              className={styles.accordionItem}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
