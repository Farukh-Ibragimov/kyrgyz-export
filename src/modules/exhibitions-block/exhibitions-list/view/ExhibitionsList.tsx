import styles from './ExhibitionsList.module.scss';
import { IExhibitionsListProps } from '../types/types';
import { ExhibitionsFilters } from '@shared/constants/consts';
import { MultiContainer, Typography } from '@shared/ui';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { FC, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';

export const ExhibitionsList: FC<IExhibitionsListProps> = ({ events }) => {
  const [filter, setFilter] = useState<'exhibition' | 'trade-mission'>('exhibition');
  const [currentPage, setCurrentPage] = useState(1);

  const handleFilterChange = (nextFilter: 'exhibition' | 'trade-mission') => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  const filteredEvents = useMemo(
    () => events.filter((event) => event.category === filter),
    [events, filter],
  );

  const itemsPerPage = 9;

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(start, start + itemsPerPage);
  }, [filteredEvents, currentPage]);

  return (
    <section>
      <MultiContainer className={styles.container}>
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

        <div className={styles.cardsList}>
          {paginatedEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(val) => setCurrentPage(val)}
          />
        )}
      </MultiContainer>
    </section>
  );
};
