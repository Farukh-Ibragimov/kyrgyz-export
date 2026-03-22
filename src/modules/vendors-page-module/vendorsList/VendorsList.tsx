import styles from './VendorsList.module.scss';
import { TEST_VENDORS, VENTORS_DATA } from '../data/data';
import { SearchFilterBar } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC, useEffect, useMemo, useState } from 'react';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { Pagination } from '@shared/ui/pagination/view/Pagination';

export const VendorsList: FC = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200,
  );
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const itemsPerPage = useMemo(() => {
    if (windowWidth <= 720) return 4;
    if (windowWidth <= 1030) return 8;
    return 12;
  }, [windowWidth]);
  const filteredVentors = useMemo(() => {
    if (selectedTypes.length === 0) return VENTORS_DATA;
    return VENTORS_DATA.filter((item) => selectedTypes.includes(item.type));
  }, [selectedTypes]);
  const totalPages = Math.ceil(filteredVentors.length / itemsPerPage);
  const paginatedVentors = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredVentors.slice(start, start + itemsPerPage);
  }, [currentPage, filteredVentors, itemsPerPage]);
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTypes]);
  return (
    <section className={styles.vendorList}>
      <Container>
        <div className={styles.container}>
          <div className={`side ${styles.mobileSide}`}>
            <SearchFilterBar
              data={TEST_VENDORS}
              selected={selectedTypes}
              onSearchChange={setSelectedTypes}
              className={styles.filterBar}
            />
          </div>
          <div className={styles.list}>
            {paginatedVentors.map((item) => (
              <CustomCard
                key={item.id}
                avatarUrl={item.image}
                title={item.title}
                description={item.description}
                className={styles.vendorCard}
                link={`/vendors/${item.endpoint}`}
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
