import styles from './PartnersList.module.scss';
import { PARTNERS_DATA } from '../data/partners-data';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { useMemo, useState, useEffect } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { Container, SearchFilterBar } from '@shared/ui';

const TEST_COUNTRIES = [
  { id: '1', name: 'Кыргызстан', value: 'kg' },
  { id: '2', name: 'Россия', value: 'ru' },
  { id: '3', name: 'Казахстан', value: 'kz' },
  { id: '4', name: 'Узбекистан', value: 'uz' },
  { id: '5', name: 'Китай', value: 'cn' },
  { id: '6', name: 'Турция', value: 'tr' },
];

export const PartnersList = () => {
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 720;
  const isTablet = windowWidth <= 1030 && windowWidth > 720;
  const itemsPerPage = isMobile ? 4 : isTablet ? 8 : 12;
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setCurrentPage(1);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredPartners = useMemo(() => {
    if (selectedCountries.length === 0) return PARTNERS_DATA;
    return PARTNERS_DATA.filter((item) => selectedCountries.includes(item.country));
  }, [selectedCountries]);
  const totalPages = Math.ceil(filteredPartners.length / itemsPerPage);
  const paginatedPartners = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPartners.slice(start, start + itemsPerPage);
  }, [currentPage, filteredPartners, itemsPerPage]);

  return (
    <section className={styles.partnersSection}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.filterColumn}>
            <SearchFilterBar
              data={TEST_COUNTRIES}
              selected={selectedCountries}
              onSearchChange={setSelectedCountries}
              className={styles.filterBar}
            />
          </div>
          <div className={styles.cardsColumn}>
            <div className={styles.cardsGrid}>
              {paginatedPartners.map((partner) => (
                <CustomCard
                  key={partner.id}
                  avatarUrl={partner.avatarUrl}
                  avatarAlt={partner.title}
                  title={partner.title}
                  description={partner.description}
                  className={styles.partnerCard}
                />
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
