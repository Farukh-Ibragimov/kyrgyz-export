import styles from './NewsDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { FC } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useNewsItem } from '@hooks/useNews';

export const NewsDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: newsItem, isLoading, error } = useNewsItem(Number(id));

  if (isLoading) {
    return (
      <section>
        <Container className={styles.container}>
          <Typography variant='body'>Загрузка новости...</Typography>
        </Container>
      </section>
    );
  }

  if (error || !newsItem) {
    return <Navigate to='/news' replace />;
  }

  const { title, date, description, images } = newsItem;

  // Преобразуем изображения из API в формат для ImageSlider
  const imageUrls = images?.map((img: { image: string }) => img.image) || [];

  const socialIconsNewsDetails = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['news', title || 'Новость']} />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Опубликовано: {date}
          </Typography>

          <Typography variant='body'>
            <div dangerouslySetInnerHTML={{ __html: description }} />
          </Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={imageUrls} />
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
