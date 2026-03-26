import styles from './NewsEventCard.module.scss'
import { NewsEventCardProps } from '../types/types'
import { IconArrowStick } from '@shared/assets/icons/Icons'
import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { Typography } from '@shared/ui/typography/view/Typography'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { paths } from '@shared/constants/consts'

export const NewsEventCard: React.FC<NewsEventCardProps> = ({
  id,
  imageUrl,
  imageAlt,
  date,
  title,
  description,
  sector,
  onDetailsClick,
  className = '',
}) => {
  const navigate = useNavigate();
  
  const handleCardClick = () => {
    navigate(`${paths.news}/${id}`);
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement, Event>
  ) => {
    e.currentTarget.src = '/default-news-image.jpg'
  }

  return (
    <div 
      className={`${styles.card} ${className}`}
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
    >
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
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                onDetailsClick?.();
              }}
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