import styles from './HeroBlock.module.scss';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { FC } from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';
import { Container } from '@shared/ui/container/view/Container';
import type { HeroProps } from '../types/types';

export const HeroBlock: FC<HeroProps> = ({ image, title, description }) => {
  return (
    <section
      className={styles.hero}
      style={{
        background: `linear-gradient(85.76deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.72%), url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container className={styles.container}>
        <BreadCrumbs />
        <div className={styles.content}>
          <Typography variant='h1' color='white' className={styles.title}>
            {title}
          </Typography>

          <Typography color='white' variant='body' weight='regular' className={styles.description}>
            {description}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
