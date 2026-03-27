import styles from './CustomHeroBlock.module.scss';
import { IHeroBlockProps } from '../types/types';
import { Container, Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { FC } from 'react';

export const CustomHeroBlock: FC<IHeroBlockProps> = ({ data }) => {
  const { image, title, description } = data;

  return (
    <div
      className={styles.section}
      style={{
        background: `linear-gradient(85.76deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.72%), url(${typeof image === 'string' ? image : image.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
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
