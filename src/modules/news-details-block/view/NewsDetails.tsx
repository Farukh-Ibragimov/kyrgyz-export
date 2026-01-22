import styles from './NewsDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { newsEvents } from '@shared/constants/consts';
import { BreadCrumbs, CustomButton, ImageSlider, MultiContainer, Typography } from '@shared/ui';
import { FC } from 'react';
import { useParams, Navigate } from 'react-router-dom';

export const NewsDetails: FC = () => {
  const { id } = useParams<{ id: string }>();

  const newsItem = newsEvents.find((item) => item.id === Number(id));

  if (!newsItem) {
    return <Navigate to='/news' replace />;
  }

  return (
    <section>
      <MultiContainer className={styles.container}>
        <BreadCrumbs color='black' />
        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {newsItem.title}
          </Typography>
          <Typography variant='body' weight='regular' color='description-grey'>
            Опубликовано: {newsItem.date}
          </Typography>
          <Typography variant='body' weight='regular'>
            {newsItem.fullDesc}
          </Typography>
        </div>
        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={newsItem.images} />
          </div>
          <div className={styles.underBox}>
            <CustomButton variant='secondary' className={styles.btn}>
              Скачать PDF
            </CustomButton>
            <div className={styles.icons}>
              <IconWhatsapp />
              <IconTelegram />
              <IconFacebook />
            </div>
          </div>
        </div>
      </MultiContainer>
    </section>
  );
};
