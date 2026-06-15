import styles from './AnalyticsCardsBlock.module.scss';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard';
import { FC, useEffect, useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useAdaptiveItemsPerPage } from '@hooks/useAdaptiveItemsPerPage';
import { useAnalytics } from '@hooks/useAnalytics';
import { useNavigate } from 'react-router-dom';

interface AnalyticsCardsBlockProps {
  selectedCategory?: string | null;
  filteredData?: any;
  isLoading?: boolean;
}

export const AnalyticsCardsBlock: FC<AnalyticsCardsBlockProps> = ({ selectedCategory, filteredData, isLoading: isFilteredLoading }) => {
  const { data: analyticsData, isLoading, error } = useAnalytics();
  const [currentPage, setCurrentPage] = useState(1);
  const { itemsPerPage, resetKey } = useAdaptiveItemsPerPage({ desktop: 9, tablet: 8, mobile: 6 });
  const navigate = useNavigate();

  const paginatedAnalytics = useMemo(() => {
    let dataToUse = filteredData || analyticsData;
    
    if (!dataToUse?.results) return [];
    
    let filteredResults = dataToUse.results;
    
    if (selectedCategory) {
      filteredResults = filteredResults.filter((item: any) => {
        return item.category === selectedCategory || 
               item.category_name === selectedCategory ||
               item.categories?.some((cat: any) => cat.name === selectedCategory);
      });
    }
    
    return filteredResults;
  }, [analyticsData, filteredData, selectedCategory]);

  const totalPages = useMemo(() => {
    if (!paginatedAnalytics) return 0;
    return Math.ceil(paginatedAnalytics.length / itemsPerPage);
  }, [paginatedAnalytics, itemsPerPage]);

  const handleDetailsClick = (id: number) => {
    navigate(`/analytics/${id}`);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey, selectedCategory]);

  if (isLoading || isFilteredLoading) {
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
              imageUrl={resolveImageUrl(item.images[0]?.image)}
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
