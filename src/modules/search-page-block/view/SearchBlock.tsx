import styles from './SearchBlock.module.scss';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { BreadCrumbs, MultiContainer, Typography } from '@shared/ui';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useSearch } from '@hooks/useSearch';
import { FC, useEffect, useMemo } from 'react';

export const SearchBlock: FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('search')?.toLowerCase() || '';

  const {
    results,
    totalCount,
    isLoading,
    error,
    page,
    setPage,
  } = useSearch(query);

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  useEffect(() => {
    setPage(1);
  }, [query, resetKey]);

  const transformedResults = useMemo(() => {
    return results.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description || '',
      date: item.date || new Date().toISOString(),
      imageUrl: item.image || '/images/default-news.jpg',
      sector: item.type || 'item',
      path: `/search/${item.type || 'item'}/${item.id}`,
    }));
  }, [results]);

  if (isLoading) {
    return (
      <section>
        <MultiContainer className={styles.container}>
          <BreadCrumbs color='black' />
          <div>Loading search results...</div>
        </MultiContainer>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <MultiContainer className={styles.container}>
          <BreadCrumbs color='black' />
          <div>Error loading search results</div>
        </MultiContainer>
      </section>
    );
  }

  return (
    <section>
      <MultiContainer className={styles.container}>
        <BreadCrumbs color='black' />

        {totalCount === 0 && <p>Ничего не найдено</p>}

        <Typography
          variant={'body'}
          color='description-grey'
          weight='medium'
          className={styles.searchTextInfo}
        >
          По запросу <b style={{ color: '#0066B3' }}>{query}</b> найдено {totalCount} материалов
        </Typography>
        <Typography
          variant={'body'}
          color='description-grey'
          weight='medium'
          className={styles.searchTextInfo}
        >
          Попробуйте изменить запрос или уточнить ключевые слова, чтобы получить более точные результаты.        
        </Typography>

        <div className={styles.cardsList}>
          {transformedResults.map((item) => (
            <NewsEventCard
              key={item.id}
              id={item.id}
              imageUrl={item.imageUrl}
              date={item.date}
              title={item.title}
              description={item.description}
              sector={item.sector}
              onDetailsClick={() => navigate(item.path)}
            />
          ))}
        </div>

        {totalCount > itemsPerPage && (
          <Pagination
            currentPage={page}
            totalPages={Math.ceil(totalCount / itemsPerPage)}
            onPageChange={setPage}
          />
        )}
      </MultiContainer>
    </section>
  );
};
