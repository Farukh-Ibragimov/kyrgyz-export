import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard'
import React, { useMemo, useState } from 'react'
import { analyticsData } from '../../../analytics-module/components/data/analytics-data'
import styles from './AnalyticsCardsBlock.module.scss'

export const AnalyticsCardsBlock: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9
  const totalPages = Math.ceil(analyticsData.length / itemsPerPage)

  const paginatedAnalytics = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return analyticsData.slice(start, start + itemsPerPage)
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

  const handleDetailsClick = (id: number) => {
    console.log('Подробнее об аналитике:', id)
    // Здесь можно добавить переход на детальную страницу
  }

  return (
    <section className={styles.analyticsCards}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedAnalytics.map((item) => (
            <AnalyticsCard
              key={item.id}
              imageUrl={item.imageUrl}
              imageAlt={item.title}
              date={item.date}
              title={item.title}
              description={item.description}
              onDetailsClick={() => handleDetailsClick(item.id)}
              className={styles.analyticsCard}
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
