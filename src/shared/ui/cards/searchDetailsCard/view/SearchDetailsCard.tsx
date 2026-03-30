import styles from './SearchDetailsCard.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { Container, CustomButton, Typography, ImageSlider } from '@shared/ui';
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
  description,
  date,
  type,
  image,
  images,
  details,
  onBack,
}) => {
  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  const apiBaseUrl = import.meta.env.VITE_API_URL?.replace('/api/v1/', '') || 'https://kyrgyz-expo.geekspro.kg';

  const displayImages = images && images.length > 0 
    ? images.map((img) => typeof img === 'string' ? img : (img.image?.startsWith('http') ? img.image : `${apiBaseUrl}${img.image}`)) 
    : (image ? [image.startsWith('http') ? image : `${apiBaseUrl}${image}`] : []);

  console.log('SearchDetailsCard - images prop:', images);
  console.log('SearchDetailsCard - displayImages:', displayImages);
  console.log('SearchDetailsCard - apiBaseUrl:', apiBaseUrl);

  return (
    <Container className={styles.container}>


        {description && (
          <div className={styles.descriptionSection}>
            <Typography variant='h3' weight='medium' className={styles.descriptionTitle}>
              {title}
            </Typography>
            <div className={styles.description} dangerouslySetInnerHTML={{ __html: description }} />
          </div>
        )}
        {displayImages.length > 0 && (
          <div className={styles.imageSection}>
            {displayImages.length === 1 ? (
              <img 
                src={displayImages[0]} 
                alt={title} 
                className={styles.singleImage}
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
