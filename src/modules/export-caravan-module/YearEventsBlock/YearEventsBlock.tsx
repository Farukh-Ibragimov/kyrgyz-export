import styles from './YearEventsBlock.module.scss';
import { AutoSlider } from '@shared/ui/autoSlider/view/AutoSlider';
import { CaravanCard } from '@shared/ui/cards/caravanCard/view/CaravanCard';
import { Container } from '@shared/ui/container/view/Container';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExportCaravan } from '@hooks/useExportCaravan';
import { paths } from '@shared/constants/consts';

export const YearEventsBlock: React.FC = () => {
  const { data: caravanData, isLoading, error } = useExportCaravan();
  const navigate = useNavigate();
  const [currentYearPage, setCurrentYearPage] = useState(1);
  const itemsPerPage = 3;

  // сортирую года по убыванию (свежие первыми), чтобы на 1-й странице были последние 3
  const sortedYears = useMemo(() => {
    const dataArray = caravanData?.results || caravanData || [];
    if (!Array.isArray(dataArray)) return [];
    return [...dataArray].sort((a: any, b: any) => {
      const yearA = parseInt(String(a.title), 10);
      const yearB = parseInt(String(b.title), 10);
      if (!isNaN(yearA) && !isNaN(yearB)) return yearB - yearA;
      return String(b.title).localeCompare(String(a.title));
    });
  }, [caravanData]);

  const totalYearPages = Math.ceil(sortedYears.length / itemsPerPage);

  const currentYearBlocks = useMemo(() => {
    const start = (currentYearPage - 1) * itemsPerPage;
    return sortedYears.slice(start, start + itemsPerPage);
  }, [currentYearPage, sortedYears]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <section className={styles.yearEvents}>
      <Container className={styles.container}>
        <div className={styles.blocks}>
          {currentYearBlocks.map((yearBlock: any) => {
            const adaptedEvents = (yearBlock.cards || []).map((event: any) => ({
              id: event.id,
              imageUrl: event.images?.[0]?.image || '',
              imageAlt: event.title,
              title: event.title,
              description: event.description,
              date: event.date || '',
              className: styles.eventCard,
            }));

            return (
              <AutoSlider
                key={yearBlock.title}
                title={yearBlock.title}
                data={adaptedEvents}
                renderItem={(event: any) => (
                  <div
                    key={event.id}
                    onClick={() => navigate(`${paths.exportCaravan}/${event.id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    <CaravanCard
                      imageUrl={event.imageUrl}
                      imageAlt={event.imageAlt}
                      date={event.date}
                      title={event.title}
                      description={event.description}
                      className={styles.eventCard}
                    />
                  </div>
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