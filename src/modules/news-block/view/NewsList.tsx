import styles from './NewsList.module.scss';
import { INewsListProps } from '../types/types';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination, ScrollBar, Typography } from '@shared/ui';
import { MultiContainer } from '@shared/ui/components';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { NewsFilters, NewsFilterKey, paths } from '@shared/constants/consts';
import { useNavigate } from 'react-router-dom';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useNewsFilters } from '@hooks/useNews';
import type { INewsItem } from '../types/types';
import type { TScrollBarItem } from '@shared/ui/scroll-bar/types/types';

export const NewsList: FC<INewsListProps> = ({ news }) => {
  const [filter, setFilter] = useState<NewsFilterKey>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const { data: filtersData } = useNewsFilters();
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({ desktop: 9, tablet: 8, mobile: 6 });
  const navigate = useNavigate();
  const handleFilterChange = (nextFilter: NewsFilterKey) => {
    setFilter((prev) => (prev === nextFilter && nextFilter !== 'all' ? 'all' : nextFilter));
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const filterButtons = useMemo(() => {
    if (!filtersData?.categories) return NewsFilters;

    const apiFilterList = [
      { key: 'all' as NewsFilterKey, label: 'Todos las noticias', name: 'Todos las noticias' },
      ...filtersData.categories.map((cat: { category: string }) => ({
        key: cat.category.toLowerCase() as NewsFilterKey,
        label: cat.category,
        name: cat.category,
      })),
    ] as const;

    return apiFilterList;
  }, [filtersData]);

  const scrollBarItems = useMemo(() => {
    if (!filtersData?.categories) return [...NewsFilters] as TScrollBarItem<NewsFilterKey>[];

    const apiFilterList: TScrollBarItem<NewsFilterKey>[] = [
      { key: 'all' as NewsFilterKey, name: 'Todos las noticias' },
      ...filtersData.categories.map((cat: { category: string }) => ({
        key: cat.category.toLowerCase() as NewsFilterKey,
        name: cat.category,
      })),
    ];

    return apiFilterList;
  }, [filtersData]);

  const filteredNews = useMemo(() => {
    if (filter === 'all') return news;
    return news.filter((item: INewsItem) => item.category === filter);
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
          {filterButtons.map(({ key, label }) => {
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
          <ScrollBar items={scrollBarItems} selectedKey={filter} onSelect={handleFilterChange} />
        </div>

        <div className={styles.cardsList}>
          {paginatedNews.map((item: INewsItem) => (
            <NewsEventCard
              key={item.id}
              id={item.id}
              imageUrl={item.images[0]}
              imageAlt={item.title}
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