import { AcademyFilterBar } from '@shared/ui/academy-filter-bar/view/AcademyFilterBar' 
import React from 'react'
import styles from './AcademyFiltersBlock.module.scss'

export const AcademyFiltersBlock: React.FC = () => {
  return (
    <section className={styles.academyFiltersBlock}>
      <div className={styles.container}>
        <h2 className={styles.title}>Фильтры</h2>
        <div className={styles.filterBarContainer}>
          <AcademyFilterBar /> 
        </div>
      </div>
    </section>
  )
}
