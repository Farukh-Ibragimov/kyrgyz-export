import styles from './RepresentativeOffices.module.scss';
import { useSalesRepresentative } from '@hooks/useTradingHouses';
import { Container, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';

export const RepresentativeOffices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const { data: salesDataRaw, isLoading } = useSalesRepresentative();

  const salesData = salesDataRaw?.results || salesDataRaw || [];

  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({
    desktop: 9,
    tablet: 6,
    mobile: 5,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const totalPages = Math.ceil(salesData.length / itemsPerPage);

  const paginatedSalesData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return salesData.slice(start, start + itemsPerPage);
  }, [salesData, currentPage, itemsPerPage]);

  if (isLoading) {
    return <div>loading...</div>;
  }

  return (
    <section className={styles.representativeOffices}>
      <Container className={styles.container}>
        <Typography variant='h4' className={styles.title}>
          Торговые представительства
        </Typography>
        <div className={styles.cards}>
          {paginatedSalesData.map((sale: any) => (
            <div
              key={sale.id}
              onClick={() => navigate(`${paths.tradeHouses}/representative/${sale.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <TradeHouseCard
                imageUrl={sale.images?.[0]?.image || ''}
                imageAlt={sale.title}
                title={sale.title}
                description={sale.description}
                className={styles.tradeHouseCard}
              />
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>
    </section>
  );
};