import styles from './Structure.module.scss';
import { AutoSlider } from '@shared/ui/autoSlider/view/AutoSlider';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAboutCenterStructure } from '@hooks/useAboutCenter';
import type { StructureItem } from '../../../types/api';

type CardT = {
  id: number;
  imageUrl: string;
  title: string;
  description: string;
  className?: string;
};

export const Structure: FC = () => {
  const navigate = useNavigate();
  const { data: structureData, isLoading } = useAboutCenterStructure();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!structureData) {
    return null;
  }

  const handleLearnMore = () => {
    navigate('/staff');
  };

  // Adapt data from API
  const adaptedData: CardT[] = structureData.results.map((item: StructureItem) => ({
    id: item.id,
    imageUrl: item.image || '/images/default-structure.jpg',
    title: item.title,
    description: item.description?.replace(/<[^>]*>/g, '') || '',
    className: styles.tradeHouseCard,
  }));

  return (
    <section className={styles.structure}>
      <Container className={styles.container}>
        <AutoSlider
          data={adaptedData}
          title='Структура центра'
          renderItem={(card: CardT) => (
            <TradeHouseCard
              key={card.id}
              imageUrl={[{ id: card.id, image: card.imageUrl }]}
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
