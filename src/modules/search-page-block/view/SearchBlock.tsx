import styles from './SearchBlock.module.scss';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { BreadCrumbs, Typography } from '@shared/ui';
import { MultiContainer } from '@shared/ui/components';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useSearchResults } from '@hooks/useSearchResults';
import { DEFAULT_NEWS_IMAGE_URL, resolveAssetUrl } from '@shared/lib/resolveAssetUrl';
import { FC, useEffect, useMemo, useState, useCallback } from 'react';

export const SearchBlock: FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = (params.get('q') || '').toLowerCase();
  const [page, setPage] = useState(1);

  const {
    results,
    totalCount,
    totalPages,
    isLoading,
    error,
    search,
  } = useSearchResults();

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  useEffect(() => {
    if (query && query.length >= 2) {
      search(query, page, itemsPerPage);
      return;
    }
    search('', 1, itemsPerPage);
  }, [query, page, itemsPerPage]);

  useEffect(() => {
    setPage(1);
  }, [query, resetKey]);

  const transformedResults = useMemo(() => {
    return results.map((item, index) => {
      const images =
        item.images
          ?.map((img) => resolveAssetUrl(img?.image))
          .filter((img): img is string => Boolean(img)) || [];

      const fixedDetails = item.details?.map(detail => ({
        ...detail,
        pdf: resolveAssetUrl(detail.pdf),
        image: resolveAssetUrl(detail.image),
        whatsapp: detail.whatsapp,
        telegram: detail.telegram,
        facebook: detail.facebook,
      }));

      const imageUrl =
        images[0] ||
        resolveAssetUrl(item.image) ||
        resolveAssetUrl(item.details?.find((detail) => detail?.image)?.image) ||
        DEFAULT_NEWS_IMAGE_URL;

      const uniqueId = item._meta 
        ? `${item._meta.app}_${item._meta.model}_${item._meta.id}`
        : `${item.type}_${item.id}_${index}`;
      
      const app = item._meta?.app || item.type || 'item';
      const model = item._meta?.model || item.type || 'item';
      const path = `/search/${app}/${model}/${item.id}`;
      
      return {
        uniqueId,
        id: item.id,
        model,
        title: item.title,
        description: item.description || '',
        date: item.date || item.data_text || new Date().toISOString(),
        imageUrl: imageUrl,
        sector: '',
        path,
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
              cardCategory={item.type}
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
