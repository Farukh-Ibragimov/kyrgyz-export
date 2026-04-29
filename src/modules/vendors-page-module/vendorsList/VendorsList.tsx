import styles from './VendorsList.module.scss';
import { SearchFilterBar } from '@shared/ui/search-filter-bar/view/SearchFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useEffect, useMemo, useState } from 'react';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useServiceProviders, useServiceProviderCategories } from '@hooks/useServiceProviders';
import type { ServiceProvider, ServiceProviderCategory } from '../../../types/api';

export const VendorsList: FC = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: categoriesData } = useServiceProviderCategories();
  
  const filterData = useMemo(() => {
    return categoriesData?.map((cat: ServiceProviderCategory) => ({
      id: cat.id.toString(),
      name: cat.title,
      value: cat.id.toString(),
    })) || [];
  }, [categoriesData]);

  const { data: vendorsData, isLoading } = useServiceProviders({
    page: currentPage,
    category: selectedTypes.join(','),
  });

  const totalPages = vendorsData?.total_pages || 0;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTypes]);

  if (isLoading && !vendorsData) {
    return <div>Loading vendors...</div>;
  }

  return (
    <section className={styles.vendorList}>
      <Container>
        <div className={styles.container}>
          <div className={`side ${styles.mobileSide}`}>
            <SearchFilterBar
              data={filterData}
              selected={selectedTypes}
              onSearchChange={setSelectedTypes}
              className={styles.filterBar}
            />
          </div>
          <div className={styles.list}>
            {vendorsData?.results?.map((item: ServiceProvider) => (
              <CustomCard
                key={item.id}
                images={item.images}
                title={item.title}
                description={item.description}
                category={item.category_name}
                date={item.date}
                className={styles.vendorCard}
                link={`/vendors/${item.id}`}
              />
            ))}
          </div>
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
