import styles from './PartnersList.module.scss';
import { PARTNERS_DATA } from '../data/partners-data';
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard';
import { CountryFilterBar } from '@shared/ui/country-filter-bar/view/CountryFilterBar';
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer';
import { useMemo, useState } from 'react';
import { Pagination } from '@shared/ui/pagination/view/Pagination';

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
  const itemsPerPage = 12;
  const totalPages = Math.ceil(PARTNERS_DATA.length / itemsPerPage);
  const paginatedPartners = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return PARTNERS_DATA.slice(start, start + itemsPerPage);
  }, [currentPage]);

  return (
    <section className={styles.partnersSection}>
      <MultiContainer className={styles.container}>
        <div className={styles.content}>
          <div className={styles.filterColumn}>
            <CountryFilterBar
              countries={TEST_COUNTRIES}
              selectedCountries={selectedCountries}
              onCountryChange={setSelectedCountries}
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
      </MultiContainer>
    </section>
  );
};
