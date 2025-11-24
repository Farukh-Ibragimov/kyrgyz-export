import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import ArrowIcon from '../../../../assets/icons/arrow-right.svg'
import LocationIcon from '../../../../assets/icons/location-card.svg'
import OrganizerIcon from '../../../../assets/icons/person-card.svg'
import { EventCardProps } from '../types/types'
import styles from './EventCard.module.scss'

export const EventCard: React.FC<EventCardProps> = ({
  imageUrl,
  imageAlt,
  date,
  title,
  duration,
  location,
  organizer,
  description,
  sector,
  onDetailsClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = '/default-event-image.jpg'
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
        <div className={styles.duration}>{duration}</div>

        <div className={styles.infoRow}>
          <img
            src={LocationIcon}
            alt='Location'
            className={styles.icon}
          />
          <span className={styles.locationText}>{location}</span>
        </div>

        <div className={styles.infoRow}>
          <img
            src={OrganizerIcon}
            alt='Organizer'
            className={styles.icon}
          />
          <span className={styles.organizerText}>{organizer}</span>
        </div>

        <div className={styles.description}>{description}</div>

        <div className={styles.footer}>
          <div className={styles.sectorContainer}>
            <div className={styles.sector}>{sector}</div>
          </div>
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
