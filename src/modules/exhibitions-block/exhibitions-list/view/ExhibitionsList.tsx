import styles from './ExhibitionsList.module.scss';
import { IEventItem, IExhibitionsListProps } from '../types/types';
import { Typography } from '@shared/ui';
import { MultiContainer } from '@shared/ui/components';
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar';
import { EventCard } from '@shared/ui/cards/eventCard/view/EventCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNavigate } from 'react-router-dom';

interface ExhibitionsListWithFiltersProps extends IExhibitionsListProps {
  categoriesData?: {
    categories?: Array<{ id: number; name: string }>;
    sectors?: Array<{ id: number; name: string }>;
    countries?: Array<{ id: number; name: string }>;
    statuses?: Array<{ id: number; name: string }>;
    months?: Array<{ id: number; name: string }>;
  };
  selected?: Record<string, string[]>;
  onSelectedChange?: (next: Record<string, string[]>) => void;
  onApplyFilters?: (filters: Record<string, string[]>) => void;
  onResetFilters?: () => void;
}

export const ExhibitionsList: FC<ExhibitionsListWithFiltersProps> = ({
  events,
  categoriesData,
  selected,
  onSelectedChange,
  onApplyFilters,
  onResetFilters,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({ desktop: 9, tablet: 8, mobile: 6 });

  const handleFilterChange = (categoryName: string) => {
    setSelectedCategory(categoryName === selectedCategory ? null : categoryName);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const filteredEvents = useMemo(() => {
    if (!selectedCategory) return events;

    const selectedCategoryObj = categoriesData?.categories?.find(
      (c) => c.name === selectedCategory,
    );

    return events.filter((event) => {
      let matches =
        event.card_category === selectedCategory ||
        event.sector === selectedCategory ||
        event.category === selectedCategory;

      if (!matches && selectedCategoryObj) {
        const categoryIndex = selectedCategoryObj.id - 1;
        const cardCategories = events.map((e) => e.card_category);
        matches = cardCategories[categoryIndex] === event.card_category;
      }

      return matches;
    });
  }, [events, selectedCategory, categoriesData]);

  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredEvents.slice(start, start + itemsPerPage);
  }, [filteredEvents, currentPage, itemsPerPage]);

  const handleDetailsClick = (event: IEventItem) => {
    if (event.category === 'trade-mission') {
      navigate(`/exhibitions/${event.id}`);
    } else {
      navigate(`/exhibition/${event.id}`);
    }
  };

  return (
    <section>
      <MultiContainer className={styles.container}>
        <div className={styles.desktopFilter}>
          <FilterBar
            filtersData={categoriesData}
            selected={selected}
            onSelectedChange={onSelectedChange}
            onApply={onApplyFilters}
            onReset={onResetFilters}
          />
        </div>

        <div className={styles.uppetFiltBox}>
          <div className={styles.mobileFilter}>
            <FilterBar
              filtersData={categoriesData}
              selected={selected}
              onSelectedChange={onSelectedChange}
              onApply={onApplyFilters}
              onReset={onResetFilters}
            />
          </div>

          <div className={styles.filters}>
            {categoriesData?.categories?.map((category) => {
              const isActive = selectedCategory === category.name;

              return (
                <button
                  key={category.id}
                  className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                  onClick={() => handleFilterChange(category.name)}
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
            <EventCard
              key={event.id}
              {...event}
              card_category={event.card_category ?? ''}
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