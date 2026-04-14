import styles from './CustomCard.module.scss';
import { CustomCardProps } from '../types/types';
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
}) => {
  const handleAvatarError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== '/default-avatar.jpg') {
      e.currentTarget.src = '/default-avatar.jpg';
    }
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={avatarUrl}
        alt={avatarAlt || title}
        className={styles.avatar}
        onError={handleAvatarError}
      />

      <div className={styles.content}>
        <Typography variant='body' className={styles.title} truncate={100}>
          {title}
        </Typography>
        <Typography variant='microBody2' color='text' className={styles.description} truncate={250}>
          {description}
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
