import styles from './ExhibitionsList.module.scss';
import { IExhibitionsListProps } from '../types/types';
import { ExhibitionsFilters } from '@shared/constants/consts';
import { FilterBar, MultiContainer, Typography } from '@shared/ui';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNavigate } from 'react-router-dom';

export const ExhibitionsList: FC<IExhibitionsListProps> = ({ events }) => {
  const [filter, setFilter] = useState<'exhibition' | 'trade-mission'>('trade-mission');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  const handleFilterChange = (nextFilter: 'exhibition' | 'trade-mission') => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const filteredEvents = useMemo(
    () => events.filter((event) => event.category === filter),
    [events, filter],
  );

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(start, start + itemsPerPage);
  }, [filteredEvents, currentPage, itemsPerPage]);

  const handleDetailsClick = (event: any) => {
    if (event.category === 'trade-mission') {
      navigate(`/mission/${event.id}`);
    } else {
      // Для выставок можно добавить другой роут в будущем
      navigate(`/exhibition/${event.id}`);
    }
  };

  return (
    <section>
      <MultiContainer className={styles.container}>
        <div className={styles.uppetFiltBox}>
          <div className={styles.upperFilt}>
            <FilterBar />
          </div>
          <div className={styles.filters}>
            {ExhibitionsFilters.map(({ key, label }) => {
              const isActive = filter === key;

              return (
                <button
                  key={key}
                  className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                  onClick={() => handleFilterChange(key)}
                >
                  <Typography variant='btn' color={isActive ? 'white' : 'primary'}>
                    {label}
                  </Typography>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.cardsList}>
          {paginatedEvents.map((event) => (
            <EventCard 
              key={event.id} 
              {...event} 
              onDetailsClick={() => handleDetailsClick(event)}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </MultiContainer>
    </section>
  );
};
