import styles from './NewsEventCard.module.scss'
import { NewsEventCardProps } from '../types/types'
import { IconArrowStick } from '@shared/assets/icons/Icons'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { Typography } from '@shared/ui/typography/view/Typography'
import React from 'react'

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
  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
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
        <Typography variant="microBody" color="text2">
          {date}
        </Typography>

        <Typography variant="body">{title}</Typography>

        <Typography variant="microBody2" color="text" truncate={200}>
          {description}
        </Typography>

        <div className={styles.footer}>
          <CustomButton
            variant="text"
            color="grey"
            className={styles.sectorButton}
          >
            {sector}
          </CustomButton>

          <div className={styles.buttonContainer}>
            <CustomButton
              color="blue"
              variant="text"
              onClick={onDetailsClick}
            >
              Подробнее
              <IconArrowStick color="currentColor" />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  )
}