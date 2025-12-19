import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import ArrowIcon from '../../../../assets/icons/arrow-right.svg'
import { TradeHouseCardProps } from '../types/types'
import styles from './TradeHouseCard.module.scss'

export const TradeHouseCard: React.FC<TradeHouseCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  description,
  onLearnMoreClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-trade-house-image.jpg'
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt || title}
        className={styles.image}
        onError={handleImageError}
      />

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description}>{description}</div>

        <div className={styles.footer}>
          <div className={styles.emptyContainer}></div>
          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='text'
              onClick={onLearnMoreClick}
              className={styles.learnMoreButton}
            >
              Узнать больше
              <img
                src={ArrowIcon}
                alt='Arrow'
                className={styles.arrowIcon}
              />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  )
}
