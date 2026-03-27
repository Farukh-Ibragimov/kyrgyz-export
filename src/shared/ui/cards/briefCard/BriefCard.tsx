import styles from './BriefCard.module.scss';
import { IconDownload, IconPdf } from '@shared/assets/icons/Icons';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC } from 'react';

type CardProps = {
  title: string;
  date: string;
  memory: string;
  fileUrl: string;
};
export const BriefCard: FC<CardProps> = ({ title, date, memory, fileUrl }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.target = '_blank';
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  return (
    <div className={styles.card} onClick={handleDownload}>
      <IconPdf />
      <div className={styles.text}>
        <Typography variant='body'>{title}</Typography>
        <Typography variant='microBody' color='text2'>
          {date}
        </Typography>
      </div>
      <div className={styles.download}>
        <IconDownload />
        <Typography variant='microBody2' color='primary'>
          {memory}
        </Typography>
      </div>
    </div>
  );
};
