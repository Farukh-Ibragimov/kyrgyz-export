import styles from './PersonCard.module.scss';
import { PersonCardProps } from './types';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';

export const PersonCard: React.FC<PersonCardProps> = ({
  imageUrl,
  imageAlt,
  name,
  position,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={resolveImageUrl(imageUrl)}
        alt={imageAlt || name}
        className={styles.image}
        onError={applyImageFallback}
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
