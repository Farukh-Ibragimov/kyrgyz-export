import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { CaravanCard } from '@shared/ui/cards/caravanCard/view/CaravanCard'
import React, { useMemo, useState } from 'react'
import { YearEvents, yearEventsData } from './data/year-events-data'
import styles from './YearEventsBlock.module.scss'

export const YearEventsBlock: React.FC = () => {
  const [currentYearPage, setCurrentYearPage] = useState(1)
  const itemsPerPage = 3 
  const totalYearPages = Math.ceil(yearEventsData.length / itemsPerPage)
  const [currentEventPages, setCurrentEventPages] = useState<Record<string, number>>(() => {
    const initialPages: Record<string, number> = {}
    yearEventsData.forEach((yearBlock) => {
      initialPages[yearBlock.year] = 0
    })
    return initialPages
  })

  const currentYearBlocks = useMemo(() => {
    const start = (currentYearPage - 1) * itemsPerPage
    return yearEventsData.slice(start, start + itemsPerPage)
  }, [currentYearPage])

  const handleYearPrevClick = () => {
    if (currentYearPage > 1) {
      setCurrentYearPage(currentYearPage - 1)
    }
  }

  const handleYearNextClick = () => {
    if (currentYearPage < totalYearPages) {
      setCurrentYearPage(currentYearPage + 1)
    }
  }

  const handleEventPrevClick = (year: string) => {
    setCurrentEventPages((prev) => ({
      ...prev,
      [year]: prev[year] > 0 ? prev[year] - 1 : 0,
    }))
  }

  const handleEventNextClick = (year: string, totalPages: number) => {
    setCurrentEventPages((prev) => ({
      ...prev,
      [year]: prev[year] < totalPages - 1 ? prev[year] + 1 : prev[year],
    }))
  }

  const formatPageNumber = (page: number) => {
    return (page + 1).toString().padStart(2, '0')
  }

  const getCurrentEvents = (yearBlock: YearEvents) => {
    const currentPage = currentEventPages[yearBlock.year] || 0
    const start = currentPage * 3 
    return yearBlock.events.slice(start, start + 3)
  }

  const getEventTotalPages = (eventsCount: number) => {
    return Math.ceil(eventsCount / 3)
  }

  const getYearPagination = () => {
    const pages: (number | 'dots')[] = []

    if (totalYearPages <= 4) {
      for (let i = 1; i <= totalYearPages; i++) pages.push(i)
      return pages
    }

    if (currentYearPage <= 3) {
      pages.push(1, 2, 3, 4, 'dots', totalYearPages)
    } else if (currentYearPage >= totalYearPages - 2) {
      pages.push(
        1,
        'dots',
        totalYearPages - 3,
        totalYearPages - 2,
        totalYearPages - 1,
        totalYearPages,
      )
    } else {
      pages.push(
        1,
        'dots',
        currentYearPage - 1,
        currentYearPage,
        currentYearPage + 1,
        'dots',
        totalYearPages,
      )
    }

    return pages
  }

  const handleEventClick = (id: number) => {
    console.log('Подробнее о событии:', id)
    // Здесь можно добавить переход на детальную страницу
  }

  return (
    <section className={styles.yearEvents}>
      <div className={styles.container}>
        {currentYearBlocks.map((yearBlock) => {
          const totalEventPages = getEventTotalPages(yearBlock.events.length)
          const currentEventPage = currentEventPages[yearBlock.year] || 0
          const currentEvents = getCurrentEvents(yearBlock)

          return (
            <div
              key={yearBlock.year}
              className={styles.yearBlock}
            >
              <div className={styles.yearHeader}>
                <h2 className={styles.yearTitle}>{yearBlock.year}</h2>

                <div className={styles.yearNavigation}>
                  <CustomButton
                    color='blue'
                    variant='circle'
                    onClick={() => handleEventPrevClick(yearBlock.year)}
                    disabled={currentEventPage === 0}
                    className={styles.navButton}
                  >
                    &larr;
                  </CustomButton>

                  <div className={styles.pageInfo}>
                    <span className={styles.currentPage}>{formatPageNumber(currentEventPage)}</span>
                    <span className={styles.pageSeparator}>/</span>
                    <span className={styles.totalPages}>
                      {formatPageNumber(totalEventPages - 1)}
                    </span>
                  </div>

                  <CustomButton
                    color='blue'
                    variant='circle'
                    onClick={() => handleEventNextClick(yearBlock.year, totalEventPages)}
                    disabled={currentEventPage === totalEventPages - 1}
                    className={styles.navButton}
                  >
                    &rarr;
                  </CustomButton>
                </div>
              </div>

              <div className={styles.cards}>
                {currentEvents.map((event) => (
                  <CaravanCard
                    key={event.id}
                    imageUrl={event.imageUrl}
                    imageAlt={event.title}
                    date={event.date}
                    title={event.title}
                    description={`${event.description}`}
                    onDetailsClick={() => handleEventClick(event.id)}
                    className={styles.eventCard}
                  />
                ))}
              </div>
            </div>
          )
        })}

        {totalYearPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={`${styles.pageBtn} ${currentYearPage === 1 ? styles.disabled : ''}`}
              onClick={handleYearPrevClick}
              disabled={currentYearPage === 1}
            >
              <IconPaginationLeft />
            </button>

            {getYearPagination().map((p, index) =>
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
                  className={`${styles.pageBtn} ${currentYearPage === p ? styles.activePage : ''}`}
                  onClick={() => setCurrentYearPage(p)}
                >
                  <Typography
                    variant={'btn'}
                    color={currentYearPage === p ? 'white' : 'black'}
                  >
                    {p}
                  </Typography>
                </button>
              ),
            )}

            <button
              className={`${styles.pageBtn} ${currentYearPage === totalYearPages ? styles.disabled : ''}`}
              onClick={handleYearNextClick}
              disabled={currentYearPage === totalYearPages}
            >
              <IconPaginationRight />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
