import styles from './TradeHouseCard.module.scss';
import { TradeHouseCardProps } from '../types/types';
import { IconArrowStick } from '@shared/assets/icons/Icons';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';

export const TradeHouseCard: React.FC<TradeHouseCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  description,
  onLearnMoreClick,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== '/default-trade-house-image.jpg') {
      e.currentTarget.src = '/default-trade-house-image.jpg';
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
        <Typography variant='body' weight='medium' className={styles.title}>
          {title}
        </Typography>
        <Typography variant='microBody2' color='text' className={styles.description}>
          <span dangerouslySetInnerHTML={{ __html: description }}></span>
        </Typography>

        <div className={styles.footer}>
          <div className={styles.emptyContainer}></div>
          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='text'
              onClick={onLearnMoreClick}
              className={styles.learnMoreButton}
            >
              Узнать больше
              <IconArrowStick className={styles.arrowIcon} />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
