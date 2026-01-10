import { tradeHousesData } from './data/trade-houses.data';
import styles from './TradeHousesBlock.module.scss';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import React from 'react';

export const TradeHousesBlock: React.FC = () => {
  return (
    <section className={styles.tradeHousesBlock}>
      <div className={styles.container}>
        <h2 className={styles.title}>Торговые дома</h2>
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
      </div>
    </section>
  );
};
