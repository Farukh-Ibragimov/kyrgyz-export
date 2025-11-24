import React from 'react'
import { PersonCardProps } from '../types/types'
import styles from './PersonCard.module.scss'

export const PersonCard: React.FC<PersonCardProps> = ({
  imageUrl,
  imageAlt,
  name,
  position,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-person-image.jpg'
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt || name}
        className={styles.image}
        onError={handleImageError}
      />

      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.position}>{position}</div>
      </div>
    </div>
  )
}
