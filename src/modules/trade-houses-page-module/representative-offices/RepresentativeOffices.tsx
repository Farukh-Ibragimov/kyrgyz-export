import { representativeOfficesData } from './data/representative-offices.data';
import styles from './RepresentativeOffices.module.scss';
import { Container, Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState, useEffect } from 'react';

export const RepresentativeOffices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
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

  const totalPages = Math.ceil(representativeOfficesData.length / itemsPerPage);
  const paginatedOffices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return representativeOfficesData.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  return (
    <section className={styles.representativeOffices}>
      <Container>
        <Typography variant='h4' className={styles.title}>
          Торговые представительства
        </Typography>
        <div className={styles.cards}>
          {paginatedOffices.map((office) => (
            <TradeHouseCard
              key={office.id}
              imageUrl={office.imageUrl}
              imageAlt={office.title}
              title={office.title}
              description={office.description}
              className={styles.tradeHouseCard}
            />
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
