import styles from './NewsCard.module.scss';
import { NewsCardProps } from '../types/types';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';

export const NewsCard: React.FC<NewsCardProps> = ({
  imageUrl,
  imageAlt,
  title,
  date,
  ministry,
  description,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.imageContainer}>
        <img
          src={resolveImageUrl(imageUrl)}
          alt={imageAlt || title}
          className={styles.image}
          onError={applyImageFallback}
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
