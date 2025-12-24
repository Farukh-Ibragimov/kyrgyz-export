import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import ArrowIcon from '../../../../assets/icons/arrow-right.svg'
import { NewsEventCardProps } from '../types/types'
import styles from './NewsEventCard.module.scss'

export const NewsEventCard: React.FC<NewsEventCardProps> = ({
  imageUrl,
  imageAlt,
  date,
  title,
  description,
  sector,
  onDetailsClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-news-image.jpg'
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
        <div className={styles.date}>{date}</div>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description}>{description}</div>

        <div className={styles.footer}>
          <CustomButton
            color='blue'
            variant='text'
            disabled={true}
            className={styles.sectorButton}
          >
            {sector}
          </CustomButton>

          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='text'
              onClick={onDetailsClick}
              className={styles.detailsButton}
            >
              Подробнее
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
