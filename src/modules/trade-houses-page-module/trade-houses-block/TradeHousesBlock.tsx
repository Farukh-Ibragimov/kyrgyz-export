import styles from './TradeHousesBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Typography } from '@shared/ui';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';
import { useTradingHouses } from '@hooks/useTradingHouses';

export const TradeHousesBlock: React.FC = () => {
  const { data: sectionData, isLoading, error } = useTradingHouses();
  const navigate = useNavigate();
  const displayedHouses = useMemo(() => {
    const dataArray = sectionData || [];
    return [...dataArray].sort((a: any, b: any) => b.id - a.id).slice(0, 3);
  }, [sectionData]);

  if (isLoading) return <div className={styles.skeletonLoader} />;
  if (error) return <div>Error loading data</div>;

  return (
    <section className={styles.tradeHousesBlock}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Торговые дома
        </Typography>
        <div className={styles.cards}>
          {displayedHouses.map((tradeHouse: any) => (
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