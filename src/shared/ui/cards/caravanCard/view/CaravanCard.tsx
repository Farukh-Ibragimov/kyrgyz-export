import styles from './CaravanCard.module.scss';
import ArrowIcon from '../../../../assets/icons/arrow-right.svg';
import { CaravanCardProps } from '../types/types';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { CustomButton } from '@shared/ui/button/view/CustomButton';

export const CaravanCard: React.FC<CaravanCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  description,
  date,
  onDetailsClick,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <img
        src={resolveImageUrl(imageUrl)}
        alt={imageAlt || title}
        className={styles.image}
        onError={applyImageFallback}
      />

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description} dangerouslySetInnerHTML={{ __html: description }}></div>
        <div className={styles.date}>{date}</div>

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
              <img src={ArrowIcon} alt='Arrow' className={styles.arrowIcon} />
            </CustomButton>
          </div>
        </div>
      </div>
    </div>
  );
};
