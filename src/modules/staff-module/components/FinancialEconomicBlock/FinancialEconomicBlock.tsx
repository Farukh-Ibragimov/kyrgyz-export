import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { StructureCard } from '@shared/ui/cards/structureCard/view/StructureCard'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { financialEconomicData } from '../../components/DepartmentsBlock/data/staff-data'
import styles from './FinancialEconomicBlock.module.scss'

export const FinancialEconomicBlock: React.FC = () => {
  const navigate = useNavigate()
  const handleLearnMore = () => {
    navigate('/staffDetails')
  }
  return (
    <section className={styles.financialEconomicBlock}>
      <div className={styles.container}>
        <div className={styles.departmentSection}>
          <h2 className={styles.departmentTitle}>Финансово-экономический отдел</h2>

          <div className={styles.cardsGrid}>
            {financialEconomicData.map((staff) => (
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
