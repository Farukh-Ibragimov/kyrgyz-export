import styles from './AcademyModal.module.scss';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { FC } from 'react';

type ModalProps = {
  title: string;
  description: string;
  image: string;
};

export const AcademyModal: FC<ModalProps> = ({ image, title, description }) => {
  return (
    <div className={styles.modal}>
      <div className={styles.image}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.textBlock}>
        <Typography variant='h6'>{title}</Typography>
        <Typography variant='body' weight='regular' className={styles.description}>
          {description}
        </Typography>
        <CustomButton variant='text' color='blue' className={styles.link}>
          Торговая карта
        </CustomButton>
        <CustomButton variant='text' color='blue' className={styles.link}>
          Карта доступа к рынку
        </CustomButton>
      </div>
    </div>
  );
};
