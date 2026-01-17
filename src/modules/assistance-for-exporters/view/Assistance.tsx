import styles from './Assistance.module.scss';
import { IHelpExportersListProps } from '../types/types';
import { MultiContainer, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { FC, useMemo, useState } from 'react';
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons';

export const Assistance: FC<IHelpExportersListProps> = ({ tradeHouses }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;
  const totalPages = Math.ceil(tradeHouses.length / itemsPerPage);

  const paginatedTradeHouses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return tradeHouses.slice(start, start + itemsPerPage);
  }, [tradeHouses, currentPage]);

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
        <Typography variant={'microBody'} weight='regular' color={'black'}>
          Центр «Кыргыз Экспорт» предоставляет предпринимателям комплексную поддержку для выхода на
          международные рынки. Мы сопровождаем компании на каждом этапе — от выбора направления и
          подготовки всех необходимых документов до сертификации продукции, оформления лицензий и
          поиска зарубежных партнёров. Наши специалисты помогают минимизировать риски, находить
          новые возможности и обеспечивать соответствие международным требованиям. Благодаря
          консультациям, аналитическим материалам и практическим рекомендациям процесс экспорта
          становится понятным, безопасным и максимально эффективным.
        </Typography>
        <div className={styles.cardsList}>
          {paginatedTradeHouses.map((item) => (
            <TradeHouseCard key={item.id} {...item} />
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
