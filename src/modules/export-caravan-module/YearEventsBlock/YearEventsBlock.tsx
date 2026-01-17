import { yearEventsData } from './data/year-events-data';
import styles from './YearEventsBlock.module.scss';
import { AutoSlider } from '@shared/ui/autoSlider/view/AutoSlider';
import { CaravanCard } from '@shared/ui/cards/caravanCard/view/CaravanCard';
import { Container } from '@shared/ui/container/view/Container';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState } from 'react';

type CardT = {
  id: number;
  imageUrl: string;
  imageAlt: string;
  date: string;
  title: string;
  description: string;
  onDetailsClick: (val: number) => void;
  className: string;
};

export const YearEventsBlock: React.FC = () => {
  const [currentYearPage, setCurrentYearPage] = useState(1);
  const itemsPerPage = 3;
  const totalYearPages = Math.ceil(yearEventsData.length / itemsPerPage);

  const currentYearBlocks = useMemo(() => {
    const start = (currentYearPage - 1) * itemsPerPage;
    return yearEventsData.slice(start, start + itemsPerPage);
  }, [currentYearPage]);

  // const handleEventClick = (id: number) => {
  //   console.log('Подробнее о событии:', id);
  //   // Здесь можно добавить переход на детальную страницу
  // };

  return (
    <section className={styles.yearEvents}>
      <Container className={styles.container}>
        <div className={styles.blocks}>
          {currentYearBlocks.map((yearBlock) => {
            return (
              <AutoSlider
                title={yearBlock.year}
                // data={yearBlock.events}
                data={[]}
                renderItem={(event: CardT) => (
                  <CaravanCard
                    key={event.id}
                    imageUrl={event.imageUrl}
                    imageAlt={event.title}
                    date={event.date}
                    title={event.title}
                    description={`${event.description}`}
                    // onDetailsClick={() => handleEventClick(event.id)}
                    className={styles.eventCard}
                  />
                )}
              />
            );
          })}
        </div>

        {totalYearPages > 1 && (
          <Pagination
            currentPage={currentYearPage}
            totalPages={totalYearPages}
            onPageChange={(val) => setCurrentYearPage(val)}
          />
        )}
      </Container>
    </section>
  );
};
