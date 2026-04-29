import styles from './CustomCard.module.scss';
import { CustomCardProps } from '../types/types';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { IconArrowStick } from '@shared/assets/icons/Icons';

export const CustomCard: React.FC<CustomCardProps> = ({
  avatarUrl,
  avatarAlt,
  title,
  description,
  link,
  className = '',
  images,
  category,
  date,
}) => {
  const imageUrl = avatarUrl || (images && images.length > 0 ? images[0].image : '');
  const cleanDescription = description.replace(/<[^>]*>/g, '');

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={resolveImageUrl(imageUrl)}
        alt={avatarAlt || title}
        className={styles.avatar}
        onError={applyImageFallback}
      />

      <div className={styles.content}>
        <Typography variant='body' className={styles.title} truncate={100}>
          {title}
        </Typography>
        
        <Typography variant='microBody2' color='text' className={styles.description} truncate={250}>
          {cleanDescription}
        </Typography>

        <div className={styles.buttonWrapper}>
          <CustomButton color='blue' variant='text' link={link} className={styles.detailsButton}>
            Подробнее
            <IconArrowStick />
          </CustomButton>
        </div>
      </div>
    </div>
  );
};
