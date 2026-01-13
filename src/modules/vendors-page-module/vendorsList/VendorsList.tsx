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
  const itemsPerPage = 12;

  const filteredVentors = useMemo(() => {
    if (selectedTypes.length === 0) return VENTORS_DATA;
    return VENTORS_DATA.filter((item) => selectedTypes.includes(item.type));
  }, [selectedTypes]);

  const totalPages = Math.ceil(filteredVentors.length / itemsPerPage);

  const paginatedVentors = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredVentors.slice(start, start + itemsPerPage);
  }, [currentPage, filteredVentors]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTypes]);
  return (
    <section className={styles.vendorList}>
      <Container>
        <div className={styles.container}>
          <div className='side'>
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
                link={item.endpoint}
              />
            ))}
          </div>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(val) => setCurrentPage(val)}
        />
      </Container>
    </section>
  );
};
