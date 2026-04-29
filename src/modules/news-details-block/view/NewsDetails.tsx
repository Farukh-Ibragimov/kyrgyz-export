import styles from './NewsDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, CustomButton, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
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

  const { title, date, description, images, detailed } = newsItem;

  const imageUrls = images?.map((img: { image: string }) => img.image) || [];
  const detailDescription = detailed?.[0]?.description || description;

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
            <div dangerouslySetInnerHTML={{ __html: detailDescription }} />
          </Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={imageUrls} />
          </div>

          <div className={styles.underBox}>
            {newsItem.detailed && newsItem.detailed.length > 0 && newsItem.detailed[0].pdf && (
            <CustomButton 
              variant='secondary' 
              className={styles.btn} 
              withArrows={false}
              onClick={() => window.open(newsItem.detailed[0].pdf, '_blank')}
            >
              Скачать PDF
            </CustomButton>
          )}

            <div className={styles.icons}>
              {socialIconsNewsDetails.map(({ id, Icon }) => {
                const detail = newsItem.detailed?.[0];
                const socialLink = detail?.[`${id}`];
                if (!socialLink) return null;
                return (
                  <span 
                    key={id} 
                    onClick={() => window.open(socialLink, '_blank')}
                    style={{ cursor: 'pointer', display: 'inline-block' }}
                  >
                    <Icon />
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
