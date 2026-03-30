import styles from './AnalyticsCardsBlock.module.scss';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useAnalytics } from '@hooks/useAnalytics';
import { useNavigate } from 'react-router-dom';

export const AnalyticsCardsBlock: FC = () => {
  const { data: analyticsData, isLoading, error } = useAnalytics();
  const [currentPage, setCurrentPage] = useState(1);
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();
  const navigate = useNavigate();

  const totalPages = useMemo(() => {
    if (!analyticsData) return 0;
    return Math.ceil(analyticsData.count / itemsPerPage);
  }, [analyticsData, itemsPerPage]);

  const paginatedAnalytics = useMemo(() => {
    if (!analyticsData?.results) return [];
    return analyticsData.results;
  }, [analyticsData]);

  const handleDetailsClick = (id: number) => {
    navigate(`/analytics/${id}`);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  if (isLoading) {
    return <div>Loading analytics...</div>;
  }

  if (error || !analyticsData) {
    return <div>Error loading analytics</div>;
  }

  return (
    <section className={styles.analyticsCards}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedAnalytics.map((item: any) => (
            <AnalyticsCard
              key={item.id}
              imageUrl={item.images[0]?.image || '/images/default-analytics.jpg'}
              imageAlt={item.title}
              date={item.date}
              title={item.title}
              description={item.description.replace(/<[^>]*>/g, '')}
              className={styles.analyticsCard}
              onDetailsClick={() => handleDetailsClick(item.id)}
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
