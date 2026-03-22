import styles from './NewsDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { newsEvents } from '@shared/constants/consts';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { FC, useMemo } from 'react';
import { Navigate, useParams } from 'react-router-dom';

export const NewsDetails: FC = () => {
  const { id } = useParams<{ id: string }>();

  const newsItem = useMemo(() => newsEvents.find((item) => item.id === Number(id)), [id]);

  if (!newsItem) {
    return <Navigate to='/news' replace />;
  }

  const { title, date, fullDesc, images } = newsItem;

  const socialIconsNewsDetails = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Опубликовано: {date}
          </Typography>

          <Typography variant='body'>{fullDesc}</Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={images} />
          </div>

          <div className={styles.underBox}>
            <CustomButton variant='secondary' className={styles.btn} withArrows={false}>
              Скачать PDF
            </CustomButton>

            <div className={styles.icons}>
              {socialIconsNewsDetails.map(({ id, Icon }) => (
                <Icon key={id} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
