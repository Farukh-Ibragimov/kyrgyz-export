import styles from './VendorsList.module.scss';
import { SearchFilterBar } from '@shared/ui/search-filter-bar/view/SearchFilterBar';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useEffect, useMemo, useState } from 'react';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { useServiceProviders, useServiceProviderCategories } from '@hooks/useServiceProviders';
import { useNavigate } from 'react-router-dom';
import type { ServiceProvider, ServiceProviderCategory } from '../../../types/api';

export const VendorsList: FC = () => {
  const navigate = useNavigate();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 720;
  const isTablet = windowWidth <= 1030 && windowWidth > 720;
  const itemsPerPage = isMobile ? 4 : isTablet ? 8 : 12;

  const { data: categoriesData } = useServiceProviderCategories();
  const { data: allVendorsData, isLoading } = useServiceProviders();

  const filterData = useMemo(() => {
    return categoriesData?.map((cat: ServiceProviderCategory) => ({
      id: cat.id.toString(),
      name: cat.category || cat.title,
      value: cat.id.toString(),
    })) || [];
  }, [categoriesData]);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setCurrentPage(1);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTypes]);

  const filteredVendors = useMemo(() => {
    if (!allVendorsData?.results) return [];
    if (selectedTypes.length === 0) return allVendorsData.results;
    return allVendorsData.results.filter((item: ServiceProvider) =>
      selectedTypes.includes(item.category.toString())
    );
  }, [selectedTypes, allVendorsData]);

  const totalPages = useMemo(() => {
    if (filteredVendors.length === 0) return 1;
    return Math.ceil(filteredVendors.length / itemsPerPage);
  }, [filteredVendors, itemsPerPage]);
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const paginatedVendors = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredVendors.slice(start, start + itemsPerPage);
  }, [currentPage, filteredVendors, itemsPerPage]);

  // Сбрасываем страницу на 1, если текущая страница выходит за пределы доступных
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  if (isLoading) {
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
          <div className={styles.cardsColumn}>
            <div className={styles.cardsGrid}>
              {paginatedVendors.map((item: ServiceProvider) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/vendors/${item.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <CustomCard
                    avatarUrl={item.images?.[0]?.image}
                    avatarAlt={item.title}
                    title={item.title}
                    description={item.description?.replace(/<[^>]*>/g, '')}
                    className={styles.vendorCard}
                  />
                </div>
              ))}
            </div>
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