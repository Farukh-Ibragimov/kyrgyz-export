import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { TradeHouseCard } from '@shared/ui/cards/tradeHouseCard/view/TradeHouseCard'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { tradeHousesData } from './data/tradeHousesData'
import styles from './Structure.module.scss'

export const Structure: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0)
  const totalPages = tradeHousesData.length
  const currentCards = tradeHousesData[currentPage] || []
  const navigate = useNavigate()

  const handlePrevClick = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextClick = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handleCardClick = () => {
    navigate('/staff')
  }

  const handleLearnMore = () => {
    navigate('/staff')
  }

  const formatPageNumber = (page: number) => {
    return (page + 1).toString().padStart(2, '0')
  }

  return (
    <section className={styles.structure}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Структура центра</h2>

          <div className={styles.navigation}>
            <CustomButton
              color='blue'
              variant='circle'
              onClick={handlePrevClick}
              disabled={currentPage === 0}
              className={styles.navButton}
            >
              &larr;
            </CustomButton>

            <div className={styles.pageInfo}>
              <span className={styles.currentPage}>{formatPageNumber(currentPage)}</span>
              <span className={styles.pageSeparator}>/</span>
              <span className={styles.totalPages}>{formatPageNumber(totalPages - 1)}</span>
            </div>

            <CustomButton
              color='blue'
              variant='circle'
              onClick={handleNextClick}
              disabled={currentPage === totalPages - 1}
              className={styles.navButton}
            >
              &rarr;
            </CustomButton>
          </div>
        </div>

        <div className={styles.cards}>
          {currentCards.map((card) => (
            <div
              key={card.id}
              className={styles.cardWrapper}
              onClick={handleCardClick}
              style={{ cursor: 'pointer' }}
            >
              <TradeHouseCard
                imageUrl={card.imageUrl}
                imageAlt={card.title}
                title={card.title}
                description={card.description}
                onLearnMoreClick={handleLearnMore}
                className={styles.tradeHouseCard}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
