import styles from './PartnersList.module.scss';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { useMemo, useState, useEffect } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';
import { Container } from '@shared/ui';
import { SearchFilterBar } from '@shared/ui/search-filter-bar/view/SearchFilterBar';
import { usePartners, usePartnersCountries } from '@hooks/usePartners';
import { useNavigate } from 'react-router-dom';
import { paths } from '@shared/constants/consts';

export const PartnersList = () => {
  const navigate = useNavigate();
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const isMobile = windowWidth <= 720;
  const isTablet = windowWidth <= 1030 && windowWidth > 720;
  const itemsPerPage = isMobile ? 4 : isTablet ? 8 : 12;

  const { data: partnersData, isLoading: partnersLoading, error: partnersError } = usePartners();
  const { data: countriesData, isLoading: countriesLoading } = usePartnersCountries();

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
  }, [selectedCountries]);

  const countries = useMemo(() => {
    if (!countriesData) return [];
    return countriesData.map((country: { id: number; country: string }) => ({
      id: country.id.toString(),
      name: country.country,
      value: country.id.toString(),
    }));
  }, [countriesData]);

  const filteredPartners = useMemo(() => {
    if (!partnersData?.results) return [];
    if (selectedCountries.length === 0) return partnersData.results;
    return partnersData.results.filter((item: { country: number }) => 
      selectedCountries.includes(item.country.toString())
    );
  }, [selectedCountries, partnersData]);

  const totalPages = useMemo(() => {
    if (!partnersData) return 1;
    return Math.ceil(partnersData.count / itemsPerPage);
  }, [partnersData, itemsPerPage]);

  const paginatedPartners = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredPartners.slice(start, start + itemsPerPage);
  }, [currentPage, filteredPartners, itemsPerPage]);

  if (partnersLoading || countriesLoading) {
    return <div>Loading partners...</div>;
  }

  if (partnersError || !partnersData) {
    return <div>Error loading partners</div>;
  }

  return (
    <section className={styles.partnersSection}>
      <Container className={styles.container}>
        <div className={styles.content}>
          <div className={styles.filterColumn}>
            <SearchFilterBar
              data={countries}
              selected={selectedCountries}
              onSearchChange={setSelectedCountries}
              className={styles.filterBar}
            />
          </div>
          <div className={styles.cardsColumn}>
            <div className={styles.cardsGrid}>
              {paginatedPartners.map((partner: { id: number; title: string; description: string; country: number; images?: { image: string }[] }) => (
                <div
                  key={partner.id}
                  onClick={() => navigate(`${paths.partners}/${partner.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <CustomCard
                    avatarUrl={resolveImageUrl(partner.images?.[0]?.image)}
                    avatarAlt={partner.title}
                    title={partner.title}
                    description={partner.description?.replace(/<[^>]*>/g, '')}
                    className={styles.partnerCard}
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
