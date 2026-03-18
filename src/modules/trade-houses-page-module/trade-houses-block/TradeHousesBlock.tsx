import { tradeHousesData } from './data/trade-houses.data';
import styles from './TradeHousesBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import React from 'react';
import { Typography } from '@shared/ui';

export const TradeHousesBlock: React.FC = () => {
  return (
    <section className={styles.tradeHousesBlock}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Торговые дома
        </Typography>
        <div className={styles.cards}>
          {tradeHousesData.map((tradeHouse) => (
            <TradeHouseCard
              key={tradeHouse.id}
              imageUrl={tradeHouse.imageUrl}
              imageAlt={tradeHouse.title}
              title={tradeHouse.title}
              description={tradeHouse.description}
              className={styles.tradeHouseCard}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
