import styles from './AnalyticsCardsBlock.module.scss';
import { analyticsData } from '../data/analytics-data';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import React, { useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';

export const AnalyticsCardsBlock: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const totalPages = Math.ceil(analyticsData.length / itemsPerPage);

  const paginatedAnalytics = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return analyticsData.slice(start, start + itemsPerPage);
  }, [currentPage]);

  // const handleDetailsClick = (id: number) => {
  //   console.log('Подробнее об аналитике:', id);
  //   // Здесь можно добавить переход на детальную страницу
  // };

  return (
    <section className={styles.analyticsCards}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedAnalytics.map((item) => (
            <AnalyticsCard
              key={item.id}
              imageUrl={item.imageUrl}
              imageAlt={item.title}
              date={item.date}
              title={item.title}
              description={item.description}
              // onDetailsClick={() => handleDetailsClick(item.id)}
              className={styles.analyticsCard}
            />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(val) => setCurrentPage(val)}
        />
      </div>
    </section>
  );
};
