import styles from './BriefCard.module.scss';
import { IconDownload, IconPdf } from '@shared/assets/icons/Icons';
import { useDownloadMutation } from '@shared/api/useDownloadQuery';
import { saveFile } from '@shared/lib/downloadFile';
import { Typography } from '@shared/ui/typography/view/Typography';
import { FC } from 'react';

type CardProps = {
  title: string;
  date: string;
  memory: string;
  downloadId: string;
};
export const BriefCard: FC<CardProps> = ({ title, date, memory, downloadId }) => {
  const { mutateAsync } = useDownloadMutation();

  const handleDownload = async () => {
    const blob = await mutateAsync(downloadId);
    saveFile(blob, 'report.pdf');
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
