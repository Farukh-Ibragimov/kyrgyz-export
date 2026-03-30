import styles from './ExhibitionsList.module.scss';
import { IEventItem, IExhibitionsListProps } from '../types/types';
import { FilterBar, MultiContainer, Typography } from '@shared/ui';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNavigate } from 'react-router-dom';

interface ExhibitionsListWithFiltersProps extends IExhibitionsListProps {
  categoriesData?: {
    categories?: Array<{ id: number; name: string }>;
  };
}

export const ExhibitionsList: FC<ExhibitionsListWithFiltersProps> = ({ events, categoriesData }) => {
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

  const handleDetailsClick = (event: IEventItem) => {
    if (event.category === 'trade-mission') {
      navigate(`/exhibitions/${event.id}`);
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
            {categoriesData?.categories?.map((category) => {
              const isActive = filter === 'trade-mission'; // Все категории относятся к trade-mission

              return (
                <button
                  key={category.id}
                  className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                  onClick={() => handleFilterChange('trade-mission')}
                >
                  <Typography variant='btn' color={isActive ? 'white' : 'primary'}>
                    {category.name}
                  </Typography>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.cardsList}>
          {paginatedEvents.map((event) => (
            <EventCard key={event.id} {...event} onDetailsClick={() => handleDetailsClick(event)} />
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
