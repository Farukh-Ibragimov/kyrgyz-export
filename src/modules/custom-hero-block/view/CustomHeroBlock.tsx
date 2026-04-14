import styles from './CustomHeroBlock.module.scss';
import { IHeroBlockProps } from '../types/types';
import { Container, Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { FC, useState } from 'react';

export const CustomHeroBlock: FC<IHeroBlockProps> = ({ data }) => {
  const { image, title, description } = data;
  const [bgImage, setBgImage] = useState(typeof image === 'string' ? image : image.src);

  const handleImageError = () => {
    if (bgImage !== '/default-hero-image.jpg') {
      setBgImage('/default-hero-image.jpg');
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
        src={bgImage}
        alt=""
        style={{ display: 'none' }}
        onError={handleImageError}
        onLoad={() => {
          // Image loaded successfully, background will use the same URL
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
