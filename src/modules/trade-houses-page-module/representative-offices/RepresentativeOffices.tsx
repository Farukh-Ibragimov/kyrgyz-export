import styles from './RepresentativeOffices.module.scss';
import { useSalesRepresentative } from '@hooks/useTradingHouses';
import { Container, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';

export const RepresentativeOffices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const navigate = useNavigate();
  const { data: salesDataRaw, isLoading } = useSalesRepresentative();

  // Handle paginated response
  const salesData = salesDataRaw?.results || salesDataRaw || [];

  const itemsPerPage = useMemo(() => {
    if (isMobile) return 9;
    if (isTablet) return 6;
    return 9;
  }, [isMobile, isTablet]);

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      setIsMobile(width <= 720);
      setIsTablet(width <= 1030 && width > 720);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [itemsPerPage]);

  const totalPages = Math.ceil(salesData.length / itemsPerPage);

  // Move useMemo before conditional return to maintain hooks order
  const paginatedSalesData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return salesData.slice(start, start + itemsPerPage);
  }, [salesData, currentPage, itemsPerPage]);

  if (isLoading) {
    return <div>loading...</div>;
  }

  return (
    <section className={styles.representativeOffices}>
      <Container>
        <Typography variant='h4' className={styles.title}>
          Торговые представительства
        </Typography>
        <div className={styles.cards}>
          {paginatedSalesData.map((office: any) => (
            <div
              key={office.id}
              onClick={() => navigate(`${paths.tradeHouses}/representative/${office.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <TradeHouseCard
                imageUrl={office.images?.[0]?.image || ''}
                imageAlt={office.title}
                title={office.title}
                description={office.description}
                className={styles.tradeHouseCard}
              />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(val) => setCurrentPage(val)}
          />
        )}
      </Container>
    </section>
  );
};
