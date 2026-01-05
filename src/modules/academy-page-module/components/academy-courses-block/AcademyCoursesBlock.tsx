import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { AnalyticsCard } from '@shared/ui/cards/analyticsCard/view/AnalyticsCard'
import React, { useMemo, useState } from 'react'
import styles from './AcademyCoursesBlock.module.scss'
import { coursesData } from './data/courses-data'

export const AcademyCoursesBlock: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9
  const totalPages = Math.ceil(coursesData.length / itemsPerPage)

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return coursesData.slice(start, start + itemsPerPage)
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
    console.log('Подробнее о курсе:', id)
    // Здесь можно добавить переход на детальную страницу
  }

  return (
    <section className={styles.academyCourses}>
      <div className={styles.container}>
        <div className={styles.cards}>
          {paginatedCourses.map((course) => (
            <AnalyticsCard
              key={course.id}
              imageUrl={course.imageUrl}
              imageAlt={course.title}
              date={course.date}
              title={course.title}
              description={course.description}
              onDetailsClick={() => handleDetailsClick(course.id)}
              className={styles.courseCard}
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
