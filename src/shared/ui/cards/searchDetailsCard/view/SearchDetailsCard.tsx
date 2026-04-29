import styles from './SearchDetailsCard.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { Container, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
import { applyImageFallback, resolveAssetUrl, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { FC } from 'react';

interface ImageItem {
  id: number;
  image: string;
}

interface DetailItem {
  id: number;
  title: string;
  description: string;
  pdf?: string;
  image?: string;
  whatsapp?: string;
  telegram?: string;
  facebook?: string;
}

interface SearchDetailsCardProps {
  title: string;
  description?: string;
  date?: string;
  type?: string;
  image?: string;
  images?: ImageItem[];
  details?: DetailItem[];
  onBack?: () => void;
}

export const SearchDetailsCard: FC<SearchDetailsCardProps> = ({
  title,
  image,
  images,
}) => {
  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  const displayImages =
    images && images.length > 0
      ? images
          .map((img) => resolveAssetUrl(typeof img === 'string' ? img : img.image))
          .filter((img): img is string => Boolean(img))
      : (() => {
          const fallback = resolveAssetUrl(image);
          return fallback ? [fallback] : [];
        })();

  return (
    <Container className={styles.container}>
        <div className={styles.descriptionSection}>
          <Typography variant='h3' weight='medium' className={styles.descriptionTitle}>
            {title}
          </Typography>
        </div>
        {displayImages.length > 0 && (
          <div className={styles.imageSection}>
            {displayImages.length === 1 ? (
              <img 
                src={resolveImageUrl(displayImages[0])} 
                alt={title} 
                className={styles.singleImage}
                onError={applyImageFallback}
              />
            ) : (
              <ImageSlider images={displayImages} />
            )}
          </div>
        )}
        <div className={styles.footer}>
          <div className={styles.actions}>
            <button className={styles.actionButton}>
              Скачать PDF
            </button>
          </div>

          <div className={styles.social}>
            <div className={styles.socialIcons}>
              {socialIcons.map(({ id, Icon }) => (
                <div key={id} className={styles.socialIcon}>
                  <Icon />
                </div>
              ))}
            </div>
          </div>
        </div>
    </Container>
  );
};
