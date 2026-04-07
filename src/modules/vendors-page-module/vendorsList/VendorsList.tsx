import styles from './VendorsList.module.scss';
import { SearchFilterBar } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useEffect, useMemo, useState } from 'react';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useServiceProviders, useServiceProviderCategories } from '@hooks/useServiceProviders';

export const VendorsList: FC = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: categoriesData } = useServiceProviderCategories();
  
  const filterData = useMemo(() => {
    return categoriesData?.map((cat: { id: number; category: string }) => ({
      id: cat.id.toString(),
      name: cat.category,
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
            {vendorsData?.results?.map((item: { id: number; images?: { image: string }[]; name: string; description: string }) => (
              <CustomCard
                key={item.id}
                avatarUrl={item.images?.[0]?.image || ''}
                title={item.name}
                description={item.description?.replace(/<[^>]*>/g, '')}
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
