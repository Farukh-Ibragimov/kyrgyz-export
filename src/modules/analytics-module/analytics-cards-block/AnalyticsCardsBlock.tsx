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

  const filteredResults = useMemo(() => {
    const dataToUse = filteredData || analyticsData;

    if (!dataToUse?.results) return [];

    let results = dataToUse.results;

    if (selectedCategory) {
      results = results.filter((item: any) => {
        return item.category === selectedCategory ||
               item.category_name === selectedCategory ||
               item.categories?.some((cat: any) => cat.name === selectedCategory);
      });
    }

    return results;
  }, [analyticsData, filteredData, selectedCategory]);

  const totalPages = useMemo(() => {
    return Math.ceil(filteredResults.length / itemsPerPage);
  }, [filteredResults, itemsPerPage]);

  const paginatedAnalytics = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredResults.slice(start, start + itemsPerPage);
  }, [filteredResults, currentPage, itemsPerPage]);

  const handleDetailsClick = (id: number) => {
    navigate(`/analytics/${id}`);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey, selectedCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredData]);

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