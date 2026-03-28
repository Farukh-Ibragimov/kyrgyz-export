import styles from './SearchDetailsCard.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { Container, CustomButton, Typography, ImageSlider } from '@shared/ui';
import { FC } from 'react';

interface SearchDetailsCardProps {
  title: string;
  description?: string;
  date?: string;
  type?: string;
  image?: string;
  images?: string[];
  onBack?: () => void;
}

export const SearchDetailsCard: FC<SearchDetailsCardProps> = ({
  title,
  description,
  date,
  type,
  image,
  images,
  onBack,
}) => {
  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  // Use images array if available, otherwise single image
  const displayImages = images && images.length > 0 ? images : (image ? [image] : []);

  return (
    <Container className={styles.container}>
      <div className={styles.header}>
        {onBack && (
          <CustomButton 
            variant='text' 
            color='blue' 
            className={styles.backButton}
            onClick={onBack}
          >
            ← Назад к результатам
          </CustomButton>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.titleSection}>
          <Typography variant='h1' weight='semiBold' className={styles.title}>
            {title}
          </Typography>
          
          <div className={styles.metaInfo}>
            {date && (
              <Typography variant='body' color='description-grey' className={styles.date}>
                {new Date(date).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </Typography>
            )}
            
            {type && (
              <CustomButton variant='text' color='grey' className={styles.typeButton}>
                {type}
              </CustomButton>
            )}
          </div>
        </div>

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

        {description && (
          <div className={styles.descriptionSection}>
            <Typography variant='h3' weight='medium' className={styles.descriptionTitle}>
              Описание
            </Typography>
            <Typography variant='body' className={styles.description}>
              <div dangerouslySetInnerHTML={{ __html: description }} />
            </Typography>
          </div>
        )}

        <div className={styles.footer}>
          <div className={styles.actions}>
            <CustomButton variant='secondary' className={styles.actionButton}>
              Скачать PDF
            </CustomButton>
            <CustomButton variant='primary' className={styles.actionButton}>
              Поделиться
            </CustomButton>
          </div>

          <div className={styles.social}>
            <Typography variant='body' color='description-grey' className={styles.shareText}>
              Поделиться в социальных сетях:
            </Typography>
            <div className={styles.socialIcons}>
              {socialIcons.map(({ id, Icon }) => (
                <div key={id} className={styles.socialIcon}>
                  <Icon />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};
