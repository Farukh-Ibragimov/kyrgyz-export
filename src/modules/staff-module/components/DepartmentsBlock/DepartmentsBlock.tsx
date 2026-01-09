import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { SimpleBreadCrumbs } from '../SimpleBreadCrumbs'
import { leadershipData } from './data/staff-data'
import styles from './DepartmentsBlock.module.scss'

export const DepartmentsBlock: React.FC = () => {
  const navigate = useNavigate()
  const handleLearnMore = () => {
    navigate('/staffDetails')
  }
  return (
    <section className={styles.departmentsBlock}>
      <div className={styles.container}>
        <SimpleBreadCrumbs color='rgba(0, 0, 0, 0.8)' />

        <h1 className={styles.mainTitle}>
          Основные отделы и их роли в работе Центра «Кыргыз Экспорт»
        </h1>

        <div className={styles.departmentSection}>
          <h2 className={styles.departmentTitle}>Руководство и административный отдел</h2>

          <div className={styles.cardsGrid}>
            {leadershipData.map((staff) => (
              <StructureCard
                key={staff.id}
                name={staff.name}
                position={staff.position}
                email={staff.email}
                className={styles.staffCard}
              />
            ))}
          </div>

          <div className={styles.viewAllButton}>
            <CustomButton
              color='blue'
              variant='secondary'
              size='md'
              onClick={handleLearnMore}
            >
              Подробнее
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  )
}
