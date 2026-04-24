import styles from './NewsCard.module.scss';
import { NewsCardProps } from '../types/types';
import { DEFAULT_NEWS_IMAGE_URL } from '@shared/lib/resolveAssetUrl';

export const NewsCard: React.FC<NewsCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  date,
  ministry,
  description,
  className = '',
}) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (e.currentTarget.src !== DEFAULT_NEWS_IMAGE_URL) {
      e.currentTarget.src = DEFAULT_NEWS_IMAGE_URL;
    }
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.imageContainer}>
        <img
          src={imageUrl}
          alt={imageAlt || title}
          className={styles.image}
          onError={handleImageError}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.text}>
          {date} • {ministry} • {<span dangerouslySetInnerHTML={{ __html: description }} />}
        </div>
      </div>
    </div>
  );
};
