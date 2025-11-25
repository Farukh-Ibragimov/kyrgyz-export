import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import ArrowIcon from '../../../../assets/icons/arrow-right.svg'
import { CustomCardProps } from '../types/types'
import styles from './CustomCard.module.scss'

export const CustomCard: React.FC<CustomCardProps> = ({
  avatarUrl,
  avatarAlt,
  title,
  description,
  onDetailsClick,
  className = '',
}) => {
  const handleAvatarError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-avatar.jpg'
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={avatarUrl}
        alt={avatarAlt || title}
        className={styles.avatar}
        onError={handleAvatarError}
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
