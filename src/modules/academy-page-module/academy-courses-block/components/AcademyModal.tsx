import styles from './AcademyModal.module.scss';
import { applyImageFallback, resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { Typography } from '@shared/ui';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { FC } from 'react';
import { ExportAcademyCardLink } from '@shared/api/mainApi';

type ModalProps = {
  title: string;
  description: string;
  image: string;
  links?: ExportAcademyCardLink[];
};

export const AcademyModal: FC<ModalProps> = ({ image, title, description, links = [] }) => {
  return (
    <div className={styles.modal}>
      <div className={styles.image}>
        <img src={resolveImageUrl(image)} alt={title} onError={applyImageFallback} />
      </div>
      <div className={styles.textBlock}>
        <Typography variant='h6'>{title}</Typography>
        <Typography variant='body' weight='regular' className={styles.description}>
          <div dangerouslySetInnerHTML={{ __html: description }} />
        </Typography>
        <div className={styles.buttons}>
          {links.map((link) => (
            <CustomButton
              key={link.id}
              variant='text'
              color='blue'
              className={styles.link}
              onClick={() => window.open(link.link, '_blank')}
            >
              {link.link_name}
            </CustomButton>
          ))}
        </div>
      </div>
    </div>
  );
};
