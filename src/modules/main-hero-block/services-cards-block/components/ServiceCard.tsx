import styles from './ServiceCard.module.scss';
import { ServiceCardProps } from '../types/types';
import { IconArrowRight } from '@shared/assets/icons/Icons';
import { Typography } from '@shared/ui';
import React from 'react'; 

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  onButtonClick,
  icon,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>

      <div className={styles.content}>
        <Typography variant='textBlock' weight='semiBold' color='black' className={styles.title}>
          {title}
        </Typography>
        <Typography variant='microBody' color='text' className={styles.description}>
          {description}
        </Typography>
      </div>

      <button className={styles.circleButton} onClick={onButtonClick}>
        <IconArrowRight width={44} height={44} color='currentColor' />
      </button>
    </div>
  );
};
