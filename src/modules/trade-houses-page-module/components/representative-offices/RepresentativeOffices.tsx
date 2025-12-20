import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard'
import React, { useMemo, useState } from 'react'
import { representativeOfficesData } from './data/representative-offices.data'
import styles from './RepresentativeOffices.module.scss'

export const RepresentativeOffices: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9
  const totalPages = Math.ceil(representativeOfficesData.length / itemsPerPage)

  const paginatedOffices = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return representativeOfficesData.slice(start, start + itemsPerPage)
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
    <section className={styles.representativeOffices}>
      <div className={styles.container}>
        <h2 className={styles.title}>Торговые представительства</h2>

        <div className={styles.cards}>
          {paginatedOffices.map((office) => (
            <TradeHouseCard
              key={office.id}
              imageUrl={office.imageUrl}
              imageAlt={office.title}
              title={office.title}
              description={office.description}
              className={styles.tradeHouseCard}
            />
          ))}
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
                <span
                  key={index}
                  className={styles.dots}
                >
                  …
                </span>
              ) : (
                <button
                  key={p}
                  className={`${styles.pageBtn} ${currentPage === p ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(p)}
                >
                  <Typography
                    variant={'btn'}
                    color={currentPage === p ? 'white' : 'black'}
                  >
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
      </div>
    </section>
  )
}
