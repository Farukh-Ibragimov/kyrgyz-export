import styles from './AnalyticsCardsBlock.module.scss';
import { analyticsData } from '../data/analytics-data';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';

export const AnalyticsCardsBlock: FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();

  const totalPages = Math.ceil(analyticsData.length / itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  const paginatedAnalytics = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return analyticsData.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);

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
