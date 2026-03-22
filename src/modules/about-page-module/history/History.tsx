import styles from './History.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const History: React.FC = () => {
  return (
    <section className={styles.history}>
      <Container>
        <div className={styles.content}>
          <Typography variant='h4' className={styles.title}>
            Наша история
          </Typography>
          <Typography variant='largeBody' weight='regular' className={styles.description}>
            {`Кыргызстан обладает богатой историей торговли и экспортного потенциала, корни которой 
уходят в эпоху Великого шелкового пути. Со временем страна активно развивала экспортные
направления, расширяя географию поставок и укрепляя позиции на мировых рынках. Центр 
«Кыргыз Экспорт» был создан, чтобы поддерживать отечественных производителей, 
помогать им выходить на зарубежные рынки и повышать конкурентоспособность кыргызской
продукции. Мы гордимся вкладом в развитие внешнеэкономических связей и стремимся
укреплять экспортный потенциал страны, открывая новые возможности для бизнеса
и экономики Кыргызстана.`}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
