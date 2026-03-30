import styles from './SearchBlock.module.scss';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { BreadCrumbs, MultiContainer, Typography } from '@shared/ui';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useWebSocketSearch } from '@hooks/useWebSocketSearch';
import { FC, useEffect, useMemo, useState } from 'react';

export const SearchBlock: FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('search')?.toLowerCase() || '';
  const [page, setPage] = useState(1);

  const {
    results,
    totalCount,
    totalPages,
    isLoading,
    error,
    search,
  } = useWebSocketSearch();

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  // Trigger search when query or pagination changes
  useEffect(() => {
    if (query && query.length >= 2) {
      search(query, page, itemsPerPage);
    }
  }, [query, page, itemsPerPage, search]);

  // Reset page when query changes
  useEffect(() => {
    setPage(1);
  }, [query, resetKey]);

  const transformedResults = useMemo(() => {
    return results.map((item, index) => {
      // Extract images array for ImageSlider with URL fix
      const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1/', '') || 'https://kyrgyz-expo.geekspro.kg';
      const images = item.images?.map(img => 
        img.image.startsWith('http') ? img.image : `${apiBaseUrl}${img.image}`
      ) || (item.image ? [
        item.image.startsWith('http') ? item.image : `${apiBaseUrl}${item.image}`
      ] : []);

      // Fix details PDF URLs
      const fixedDetails = item.details?.map(detail => ({
        ...detail,
        pdf: detail.pdf?.startsWith('http') ? detail.pdf : `${apiBaseUrl}${detail.pdf}`,
        whatsapp: detail.whatsapp,
        telegram: detail.telegram,
        facebook: detail.facebook,
      }));

      // Fix image URLs - use API base URL for relative paths
      const rawImageUrl = item.images?.[0]?.image || item.image || '/images/default-news.jpg';
      const imageUrl = rawImageUrl.startsWith('http') 
        ? rawImageUrl 
        : `${apiBaseUrl}${rawImageUrl}`;

      // Create unique key from _meta or fallback to index
      const uniqueId = item._meta 
        ? `${item._meta.app}_${item._meta.model}_${item._meta.id}`
        : `${item.type}_${item.id}_${index}`;
      
      // Build path with proper fallbacks
      const app = item._meta?.app || item.type || 'item';
      const model = item._meta?.model || item.type || 'item';
      const path = `/search/${app}/${model}/${item.id}`;
      
      console.log('SearchBlock item:', { id: item.id, app, model, path, _meta: item._meta });
      
      return {
        uniqueId,
        id: item.id,
        model,
        title: item.title,
        description: item.description || '',
        date: item.date || item.data_text || new Date().toISOString(),
        imageUrl: imageUrl,
        sector: item.type || 'item',
        path,
        // Pass full data for detail page
        images,
        details: fixedDetails,
        _meta: item._meta,
        type: item.type,
      };
    });
  }, [results]);

  if (isLoading && results.length === 0) {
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
          <div>Error loading search results: {error}</div>
        </MultiContainer>
      </section>
    );
  }

  return (
    <section>
      <MultiContainer className={styles.container}>
        <BreadCrumbs color='black' />

        {query.length >= 2 && totalCount === 0 && !isLoading && <p>Ничего не найдено</p>}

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
              key={item.uniqueId}
              id={item.id}
              imageUrl={item.imageUrl}
              date={item.date}
              title={item.title}
              description={item.description}
              sector={item.sector}
              onDetailsClick={() => navigate(item.path, { state: { item } })}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </MultiContainer>
    </section>
  );
};
