import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { CustomCard } from '@shared/ui/cards/customCard/view/CustomCard'
import { CountryFilterBar } from '@shared/ui/country-filter-bar/view/CountryFilterBar'
import { MultiContainer } from '@shared/ui/multi-container/view/MultiContainer'
import { useMemo, useState } from 'react'
import { PARTNERS_DATA } from '../data/partners-data'
import styles from './PartnersList.module.scss'

const TEST_COUNTRIES = [
  { id: '1', name: 'Кыргызстан', value: 'kg' },
  { id: '2', name: 'Россия', value: 'ru' },
  { id: '3', name: 'Казахстан', value: 'kz' },
  { id: '4', name: 'Узбекистан', value: 'uz' },
  { id: '5', name: 'Китай', value: 'cn' },
  { id: '6', name: 'Турция', value: 'tr' },
]

export const PartnersList = () => {
  const [selectedCountries, setSelectedCountries] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12
  const totalPages = Math.ceil(PARTNERS_DATA.length / itemsPerPage)
  const paginatedPartners = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return PARTNERS_DATA.slice(start, start + itemsPerPage)
  }, [currentPage])
  const getPagination = () => {
    const pages: (number | 'dots')[] = []
    if (totalPages <= 4) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
      return pages
    }
    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, 'dots', totalPages)
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, 'dots', totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
    } else {
      pages.push(1, 'dots', currentPage - 1, currentPage, currentPage + 1, 'dots', totalPages)
    }
    return pages
  }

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
          <div className={styles.pagination}>
            <button
              className={`${styles.pageBtn} ${currentPage === 1 ? styles.disabled : ''}`}
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <IconPaginationLeft />
            </button>
            {getPagination().map((p, index) =>
              p === 'dots' ? (
                <span key={index} className={styles.dots}>
                  …
                </span>
              ) : (
                <button
                  key={p}
                  className={`${styles.pageBtn} ${currentPage === p ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(p)}
                >
                  <Typography variant={'btn'} color={currentPage === p ? 'white' : 'black'}>
                    {p}
                  </Typography>
                </button>
              ),
            )}
            <button
              className={`${styles.pageBtn} ${currentPage === totalPages ? styles.disabled : ''}`}
              onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <IconPaginationRight />
            </button>
          </div>
        )}
      </MultiContainer>
    </section>
  )
}
