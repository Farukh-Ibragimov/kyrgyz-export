import styles from './EventCard.module.scss';
import { EventCardProps } from '../types/types';
import { IconArrowStick } from '@shared/assets/icons/Icons';
import LocationIcon from '@shared/assets/icons/location-card.svg';
import OrganizerIcon from '@shared/assets/icons/person-card.svg';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC, SyntheticEvent } from 'react';

export const EventCard: FC<EventCardProps> = ({
  imageUrl,
  imageAlt,
  date,
  title,
  duration,
  card_category,
  location,
  organizer,
  description,
  sector,
  onDetailsClick,
  className = '',
}) => {
  const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
    // Prevent infinite loop if default image also fails to load
    if (e.currentTarget.src !== '/default-event-image.jpg') {
      e.currentTarget.src = '/default-event-image.jpg';
    }
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt || title}
        className={styles.image}
        onError={handleImageError}
      />

      <div className={styles.content}>
        <Typography variant='microBody' color='text2' className={styles.date}>
          {date}
        </Typography>
        <Typography variant='body' truncate={120} className={styles.title}>
          {title}
        </Typography>
        <Typography variant='microBody2' className={styles.duration}>
          {duration}
        </Typography>

        <div className={styles.infoRow}>
          <img src={LocationIcon} alt='Location' className={styles.icon} />
          <Typography variant='microBody2' color='text2' className={styles.locationText}>
            {location}
          </Typography>
        </div>

        <div className={styles.infoRow}>
          <img src={OrganizerIcon} alt='Organizer' className={styles.icon} />
          <div className={`${styles.organizerText} ${styles.microBody2} ${styles.text2}`}>
            <div dangerouslySetInnerHTML={{ __html: organizer }} />
          </div>
        </div>

        <Typography
          truncate={200}
          variant='microBody2'
          color='text2'
          className={styles.description}
        >
          {description}
        </Typography>

        <div className={styles.footer}>
          <div className={styles.sectorContainer}>
            <CustomButton variant='text' color='grey' className={styles.sector}>
              {card_category}
            </CustomButton>
          </div>
          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='text'
              onClick={onDetailsClick}
              className={styles.detailsButton}
            >
              Подробнее
              <IconArrowStick />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
