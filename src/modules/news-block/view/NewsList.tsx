import styles from './NewsList.module.scss';
import { INewsListProps } from '../types/types';
import { FC, useMemo, useState } from 'react';
import { MultiContainer, Typography } from '@shared/ui';
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons';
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

  const getPagination = () => {
    const pages: (number | 'dots')[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, 'dots', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, 'dots', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, 'dots', currentPage - 1, currentPage, currentPage + 1, 'dots', totalPages);
    }

    return pages;
  };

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
          <div className={styles.pagination}>
            <button
              className={`${styles.pageBtn} ${currentPage === 1 ? styles.disabled : ''}`}
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
            >
              <IconPaginationLeft />
            </button>

            {getPagination().map((p, index) =>
              p === 'dots' ? (
                <span key={index} className={styles.dots}>
                  …
                </span>
              ) : (
                <button
                  key={p}
                  className={`${styles.pageBtn} ${currentPage === p ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(p)}
                >
                  <Typography variant='btn' color={currentPage === p ? 'white' : 'black'}>
                    {p}
                  </Typography>
                </button>
              ),
            )}

            <button
              className={`${styles.pageBtn} ${currentPage === totalPages ? styles.disabled : ''}`}
              onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
            >
              <IconPaginationRight />
            </button>
          </div>
        )}
      </MultiContainer>
    </section>
  );
};
