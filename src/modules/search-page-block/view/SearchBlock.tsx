import styles from './SearchBlock.module.scss';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { NewsEventCard } from '@shared/ui/cards/newsEventCard/view/NewsEventCard';
import { searchData } from '@shared/constants/consts';
import { BreadCrumbs, MultiContainer, Typography } from '@shared/ui';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { FC, useEffect, useMemo, useState } from 'react';

export const SearchBlock: FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('q')?.toLowerCase() || '';

  const [currentPage, setCurrentPage] = useState(1);

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  const filteredData = useMemo(
    () =>
      searchData.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.keywords.some((k) => k.toLowerCase().includes(query)),
      ),
    [query],
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  return (
    <section>
      <MultiContainer className={styles.container}>
        <BreadCrumbs color='black' />

        {filteredData.length === 0 && <p>Ничего не найдено</p>}

        <Typography
          variant={'body'}
          color='description-grey'
          weight='medium'
          className={styles.searchTextInfo}
        >
          По запросу <b style={{ color: '#0066B3' }}>{query}</b> найдено {filteredData.length} материалов
        </Typography>
        <Typography
          variant={'body'}
          color='description-grey'
          weight='medium'
          className={styles.searchTextInfo}
        >
          Попробуйте изменить запрос или уточнить ключевые слова, чтобы получить более точные результаты.        </Typography>

        <div className={styles.cardsList}>
          {paginatedData.map((item) => (
            <NewsEventCard
              key={item.id}
              imageUrl={item.imageUrl}
              date={item.date}
              title={item.title}
              description={item.description}
              sector={item.sector}
              onDetailsClick={() => navigate(item.path)}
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
