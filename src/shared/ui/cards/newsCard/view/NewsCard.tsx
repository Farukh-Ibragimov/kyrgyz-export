import React from 'react'
import { NewsCardProps } from '../types/types'
import styles from './NewsCard.module.scss'

export const NewsCard: React.FC<NewsCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  date,
  ministry,
  description,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-news-image.jpg'
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.imageContainer}>
        <img
          src={imageUrl}
          alt={imageAlt || title}
          className={styles.image}
          onError={handleImageError}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.text}>
          {date} • {ministry} • {description}
        </div>
      </div>
    </div>
  )
}
