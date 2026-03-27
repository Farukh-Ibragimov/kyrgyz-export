import styles from './NewsList.module.scss';
import { INewsListProps } from '../types/types';
import { FC, useEffect, useMemo, useState } from 'react';
import { MultiContainer, Pagination, ScrollBar, Typography } from '@shared/ui';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { NewsFilters, NewsFilterKey, paths } from '@shared/constants/consts';
import { useNavigate } from 'react-router-dom';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNewsFilters } from '@hooks/useNews';

export const NewsList: FC<INewsListProps> = ({ news }) => {
  const [filter, setFilter] = useState<NewsFilterKey>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const { data: filtersData } = useNewsFilters();

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  const navigate = useNavigate();

  const handleFilterChange = (nextFilter: NewsFilterKey) => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  // Создаем фильтры из API данных
  const apiFilters = useMemo(() => {
    if (!filtersData?.categories) return NewsFilters;
    
    const apiFilterList = [
      { key: 'all' as NewsFilterKey, label: 'Все новости', name: 'Все новости' },
      ...filtersData.categories.map((cat: any) => ({
        key: cat.category.toLowerCase() as NewsFilterKey,
        label: cat.category,
        name: cat.category
      }))
    ];
    
    return apiFilterList;
  }, [filtersData]);

  const filteredNews = useMemo(() => {
    if (filter === 'all') return news;
    return news.filter((item) => item.category === filter);
  }, [news, filter]);

  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const paginatedNews = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredNews.slice(start, start + itemsPerPage);
  }, [filteredNews, currentPage, itemsPerPage]);

  return (
    <section>
      <MultiContainer className={styles.container}>
        <div className={styles.filters}>
          {apiFilters.map(({ key, label }) => {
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

        <div className={styles.filterAdaptive}>
          <ScrollBar items={apiFilters} selectedKey={filter} onSelect={handleFilterChange} />
        </div>

        <div className={styles.cardsList}>
          {paginatedNews.map((item) => (
            <NewsEventCard
              key={item.id}
              id={item.id}
              imageUrl={item.images[0]}
              imageAlt={item.images[0]}
              date={item.date}
              title={item.title}
              description={item.description}
              sector={item.sector}
              onDetailsClick={() => navigate(`${paths.news}/${item.id}`)}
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
