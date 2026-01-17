import styles from './NewsList.module.scss';
import { INewsListProps } from '../types/types';
import { FC, useMemo, useState } from 'react';
import { MultiContainer, Pagination, Typography } from '@shared/ui';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { NewsFilters, NewsFilterKey } from '@shared/constants/consts';

export const NewsList: FC<INewsListProps> = ({ news }) => {
  const [filter, setFilter] = useState<NewsFilterKey>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const handleFilterChange = (nextFilter: NewsFilterKey) => {
    setFilter(nextFilter);
    setCurrentPage(1);
  };

  const filteredNews = useMemo(() => {
    if (filter === 'all') return news;
    return news.filter((item) => item.category === filter);
  }, [news, filter]);

  const itemsPerPage = 9;
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const paginatedNews = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredNews.slice(start, start + itemsPerPage);
  }, [filteredNews, currentPage]);

  return (
    <section>
      <MultiContainer className={styles.container}>
        <div className={styles.filters}>
          {NewsFilters.map(({ key, label }) => {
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
          {paginatedNews.map((item) => (
            <NewsEventCard
              key={item.id}
              imageUrl={item.imageUrl}
              imageAlt={item.imageAlt}
              date={item.date}
              title={item.title}
              description={item.description}
              sector={item.sector}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            onPageChange={(v) => setCurrentPage(v)}
            totalPages={totalPages}
          />
        )}
      </MultiContainer>
    </section>
  );
};
