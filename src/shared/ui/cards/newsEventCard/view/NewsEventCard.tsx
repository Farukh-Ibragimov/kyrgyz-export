import styles from './NewsEventCard.module.scss';
import { NewsEventCardProps } from '../types/types';
import { IconArrowStick } from '@shared/assets/icons/Icons';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { useNavigate } from 'react-router-dom';

export const NewsEventCard: React.FC<NewsEventCardProps> = ({
  id,
  imageUrl,
  imageAlt,
  date,
  title,
  description,
  sector,
  cardCategory,
  onDetailsClick,
  className = '',
}) => {
  const navigate = useNavigate();
  const cleanedDescription = description.replace(/<[^>]*>/g, '');

  const handleCardClick = () => {
    if (onDetailsClick) {
      onDetailsClick();
    } else {
      navigate(`/news/${id}`);
    }
  };

  return (
    <div
      className={`${styles.card} ${className}`}
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
    >
      <img
        src={resolveImageUrl(imageUrl)}
        alt={imageAlt || title}
        className={styles.image}
        onError={applyImageFallback}
      />

      <div className={styles.content}>
        <Typography variant='microBody' color='text2'>
          {date}
        </Typography>

        <Typography variant='body'>{title}</Typography>

        <Typography variant='microBody2' color='text' truncate={200}>
          {cleanedDescription}
        </Typography>

        <div className={styles.footer}>
          <CustomButton variant='text' color='grey' className={styles.sectorButton}>
            {cardCategory || sector} 
          </CustomButton>

          <div className={styles.buttonContainer}>
            <CustomButton color='blue' variant='text' onClick={() => {
              if (onDetailsClick) {
                onDetailsClick();
              } else {
                navigate(`/news/${id}`);
              }
            }}>
              Подробнее
              <IconArrowStick color='currentColor' />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
