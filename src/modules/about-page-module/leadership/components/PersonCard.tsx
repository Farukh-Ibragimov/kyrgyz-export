import styles from './PersonCard.module.scss';
import { PersonCardProps } from './types';
import { Typography } from '@shared/ui';

export const PersonCard: React.FC<PersonCardProps> = ({
  imageUrl,
  imageAlt,
  name,
  position,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== '/default-person-image.jpg') {
      e.currentTarget.src = '/default-person-image.jpg';
    }
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={imageUrl}
        alt={imageAlt || name}
        className={styles.image}
        onError={handleImageError}
      />

      <div className={styles.content}>
        <Typography variant='body' weight='medium' className={styles.name}>
          {name}
        </Typography>
        <Typography variant='microBody' className={styles.position}>
          {position}
        </Typography>
      </div>
    </div>
  );
};
