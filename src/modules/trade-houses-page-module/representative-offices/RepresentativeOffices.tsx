import { representativeOfficesData } from './data/representative-offices.data';
import styles from './RepresentativeOffices.module.scss';
import { Typography } from '@shared/ui';
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import React, { useMemo, useState } from 'react';

export const RepresentativeOffices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const totalPages = Math.ceil(representativeOfficesData.length / itemsPerPage);

  const paginatedOffices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return representativeOfficesData.slice(start, start + itemsPerPage);
  }, [currentPage]);

  return (
    <section className={styles.representativeOffices}>
      <div className={styles.container}>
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
      </div>
    </section>
  );
};
