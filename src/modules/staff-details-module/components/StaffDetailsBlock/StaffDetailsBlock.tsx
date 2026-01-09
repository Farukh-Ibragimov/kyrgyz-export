import { SimpleBreadCrumbs } from '@modules/staff-module/components/SimpleBreadCrumbs'
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons'
import { Typography } from '@shared/ui'
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard'
import React, { useMemo, useState } from 'react'
import { allStaffData, getAllDepartments } from '../../data/staff-details-data'
import styles from './StaffDetailsBlock.module.scss'

interface StaffDetailsBlockProps {
  department?: string
}

export const StaffDetailsBlock: React.FC<StaffDetailsBlockProps> = ({ department }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 18
  let displayData = allStaffData
  if (department) {
    const allDepartments = getAllDepartments()
    const deptIndex = allDepartments.indexOf(department)
    if (deptIndex !== -1) {
      switch (department) {
        case 'Руководство и административный отдел':
          displayData = displayData.slice(0, 27)
          break
        case 'Отдел по развитию экспорта':
          displayData = displayData.slice(27, 54)
          break
        case 'Финансово-экономический отдел':
          displayData = displayData.slice(54, 81)
          break
        case 'Отдел маркетинга и международных связей':
          displayData = displayData.slice(81, 108)
          break
      }
    }
  }

  const totalPages = Math.ceil(displayData.length / itemsPerPage)

  const paginatedStaff = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return displayData.slice(start, start + itemsPerPage)
  }, [currentPage, displayData])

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
  const visibleDepartments = useMemo(() => {
    const depts = new Set<string>()
    paginatedStaff.forEach((staff) => {
      depts.add(staff.department)
    })
    return Array.from(depts)
  }, [paginatedStaff])

  const groupedByDepartment = useMemo(() => {
    const groups: Record<string, typeof paginatedStaff> = {}
    paginatedStaff.forEach((staff) => {
      if (!groups[staff.department]) {
        groups[staff.department] = []
      }
      groups[staff.department].push(staff)
    })
    return groups
  }, [paginatedStaff])

  return (
    <section className={styles.staffDetailsBlock}>
      <div className={styles.container}>
        <SimpleBreadCrumbs />
        {visibleDepartments.map((dept) => (
          <div
            key={dept}
            className={styles.departmentGroup}
          >
            <h2 className={styles.departmentTitle}>{dept}</h2>

            <div className={styles.cards}>
              {groupedByDepartment[dept].map((staff) => (
                <StructureCard
                  key={staff.id}
                  name={staff.name}
                  position={staff.position}
                  email={staff.email}
                  className={styles.staffCard}
                />
              ))}
            </div>
          </div>
        ))}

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
