import styles from './AnalyticsCardsBlock.module.scss';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useAnalyticsProducts } from '@shared/hooks/useMainPageData';
import { useNavigate } from 'react-router-dom';

export const AnalyticsCardsBlock: FC = () => {
  const { data: analyticsProducts, isLoading, error } = useAnalyticsProducts();
  const [currentPage, setCurrentPage] = useState(1);
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage();
  const navigate = useNavigate();

  const totalPages = useMemo(() => {
    if (!analyticsProducts) return 0;
    return Math.ceil(analyticsProducts.length / itemsPerPage);
  }, [analyticsProducts, itemsPerPage]);

  const paginatedAnalytics = useMemo(() => {
    if (!analyticsProducts) return [];
    const start = (currentPage - 1) * itemsPerPage;
    return analyticsProducts.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage, analyticsProducts]);

  const handleDetailsClick = (id: number) => {
    navigate(`/analytics/${id}`);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  if (isLoading) {
    return <div>Loading analytics...</div>;
  }

  if (error || !analyticsProducts) {
    return <div>Error loading analytics</div>;
  }

  return (
    <section className={styles.analyticsCards}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedAnalytics.map((item) => (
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

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(val) => setCurrentPage(val)}
        />
      </div>
    </section>
  );
};
