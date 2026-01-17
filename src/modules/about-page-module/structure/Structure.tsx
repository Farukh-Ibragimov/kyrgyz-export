import { tradeHousesData } from './data/tradeHousesData';
import styles from './Structure.module.scss';
import { AutoSlider } from '@shared/ui/autoSlider/view/AutoSlider';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

type CardT = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  onLearnMoreClick: () => void;
  className: string;
};

export const Structure: FC = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/staff');
  };

  return (
    <section className={styles.structure}>
      <Container className={styles.container}>
        <AutoSlider
          data={tradeHousesData}
          title='Структура центра'
          renderItem={(card: CardT) => (
            <TradeHouseCard
              imageUrl={card.imageUrl}
              imageAlt={card.title}
              title={card.title}
              description={card.description}
              onLearnMoreClick={handleLearnMore}
              className={styles.tradeHouseCard}
            />
          )}
        />
      </Container>
    </section>
  );
};
