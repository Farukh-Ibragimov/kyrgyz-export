import styles from './CustomHeroBlock.module.scss';
import { IHeroBlockProps } from '../types/types';
import { MultiContainer, Typography } from '@shared/ui';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { FC } from 'react';

export const CustomHeroBlock: FC<IHeroBlockProps> = ({ data }) => {
  const { image, title, description } = data;

  return (
    <div className={styles.section}>
      <div className={styles.container}>
        <img src={image.src} alt={image.alt} />

        <MultiContainer className={styles.box}>
          <BreadCrumbs />

          <div className={styles.head}>
            <Typography variant='h1' color='white'>
              {title}
            </Typography>

            <Typography variant='body' color='white'>
              {description}
            </Typography>
          </div>
        </MultiContainer>
      </div>
    </div>
  );
};
