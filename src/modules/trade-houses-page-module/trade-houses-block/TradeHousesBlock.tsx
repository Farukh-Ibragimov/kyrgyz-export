import styles from './TradeHousesBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import React from 'react';
import { Typography } from '@shared/ui';
import { useTradingHouses } from '@shared/hooks/useMainPageData';

export const TradeHousesBlock: React.FC = () => {
  const { data: houseData = [], isLoading } = useTradingHouses();

  if (isLoading) {
    return <div>loading...</div>;
  }

  return (
    <section className={styles.tradeHousesBlock}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Торговые дома
        </Typography>
        <div className={styles.cards}>
          {houseData.map((tradeHouse) => (
            <TradeHouseCard
              key={tradeHouse.id}
              imageUrl={tradeHouse.images}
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
