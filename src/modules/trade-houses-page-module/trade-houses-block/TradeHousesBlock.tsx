import styles from './TradeHousesBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import React from 'react';
import { Typography } from '@shared/ui';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';
import { useTradingHouses } from '@hooks/useTradingHouses';

export const TradeHousesBlock: React.FC = () => {
  const { data: sectionData, isLoading, error } = useTradingHouses();
  const navigate = useNavigate();

  if (isLoading) return <div>loading...</div>;
  if (error) return <div>Error loading data</div>;

  // API returns array directly, not paginated response
  const dataArray = sectionData || [];

  return (
    <section className={styles.tradeHousesBlock}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Торговые дома
        </Typography>
        <div className={styles.cards}>
          {dataArray.map((tradeHouse: any) => (
            <div
              key={tradeHouse.id}
              onClick={() => navigate(`${paths.tradeHouses}/${tradeHouse.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <TradeHouseCard
                imageUrl={tradeHouse.images?.[0]?.image || ''}
                imageAlt={tradeHouse.title}
                title={tradeHouse.title}
                description={tradeHouse.description}
                className={styles.tradeHouseCard}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
