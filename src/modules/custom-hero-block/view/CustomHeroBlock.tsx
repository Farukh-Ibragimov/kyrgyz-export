import styles from './CustomHeroBlock.module.scss';
import { IHeroBlockProps } from '../types/types';
import { DEFAULT_IMAGE_URL, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Container, Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { FC, useState } from 'react';

export const CustomHeroBlock: FC<IHeroBlockProps> = ({ data }) => {
  const { image, title, description } = data;
  const sourceImage = typeof image === 'string' ? image : image.src;
  const [bgImage, setBgImage] = useState(resolveImageUrl(sourceImage));

  const handleImageError = () => {
    if (bgImage !== DEFAULT_IMAGE_URL) {
      setBgImage(DEFAULT_IMAGE_URL);
    }
  };

  return (
    <div
      className={styles.section}
      style={{
        backgroundImage: `linear-gradient(85.76deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.72%), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <img
        src={resolveImageUrl(sourceImage)}
        alt=""
        style={{ display: 'none' }}
        onError={handleImageError}
        onLoad={() => {
        }}
      />
      <Container className={styles.container}>
        <BreadCrumbs />

        <div className={styles.head}>
          <Typography variant='h1' color='white' className={styles.title}>
            {title}
          </Typography>
          <div>
            <Typography variant='body' color='white' className={styles.description}>
              <span dangerouslySetInnerHTML={{ __html: description }}></span>
            </Typography>
          </div>
        </div>
      </Container>
    </div>
  );
};
