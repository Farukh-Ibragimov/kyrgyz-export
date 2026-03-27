import styles from './StructureCard.module.scss';
import { StructureCardProps } from '../types/types';
import { FC } from 'react';
import { Typography } from '@shared/ui/typography/view/Typography';
import { IconEmail } from '@shared/assets/icons/Icons';

export const StructureCard: FC<StructureCardProps> = ({
  name,
  position,
  email,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <Typography variant='textBlock' className={styles.name}>
        {name}
      </Typography>
      <Typography variant='microBody' color='text' className={styles.position}>
        {position}
      </Typography>

      <div className={styles.emailContainer}>
        <IconEmail color='currentColor' className={styles.emailIcon} />
        <a target='_blank' href={`mailto:${email}`}>
          <Typography variant='body' className={styles.email}>
            {email}
          </Typography>
        </a>
      </div>
    </div>
  );
};
