import styles from './ProfessionalServicesBlock.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const ProfessionalServicesBlock: React.FC = () => {
  const services = ['торговое информирование', 'развитие экспорта', 'продвижение экспорта'];
  return (
    <section className={styles.professionalServices}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <div className={styles.textContent}>
              <h2 className={styles.title}>
                Профессиональные услуги для роста и развития вашего бизнеса
              </h2>
              <Typography variant='body' weight='regular' className={styles.description}>
                Центр по развитию и продвижению экспорта «Кыргыз Экспорт» при Министерстве экономики
                и коммерции Кыргызской Республики, предоставляет сервисную поддержку производителям
                и экспортерам Кыргызской Республики. Спектр услуг Центра состоит из трех основных
                направлений:
              </Typography>
              <ul className={styles.servicesList}>
                {services.map((service, index) => (
                  <li key={index} className={styles.serviceItem}>
                    <Typography variant='body' weight='regular'>
                      {service}
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.imageBlock}></div>
        </div>
      </Container>
    </section>
  );
};
