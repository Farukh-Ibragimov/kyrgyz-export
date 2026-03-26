import styles from './NewsDetailPage.module.scss';
import { FC, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';

export const NewsDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();

  // Временные данные - нужно подключить к API
  const newsEvents = [
    {
      id: 1,
      title: 'Новость 1',
      date: '2024-01-15',
      fullDesc: '<p>Полное описание новости 1...</p>',
      images: ['/images/news1.jpg', '/images/news2.jpg'],
      pdf: '/documents/news1.pdf',
    },
    {
      id: 2,
      title: 'Новость 2',
      date: '2024-01-16',
      fullDesc: '<p>Полное описание новости 2...</p>',
      images: ['/images/news3.jpg'],
      pdf: '/documents/news2.pdf',
    },
  ];

  const newsItem = useMemo(() => newsEvents.find((item) => item.id === Number(id)), [id]);

  if (!newsItem) {
    return <Navigate to='/news' replace />;
  }

  const { title, date, fullDesc, images, pdf } = newsItem;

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

          <Typography variant='body'>
            <div dangerouslySetInnerHTML={{ __html: fullDesc }} />
          </Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={images} />
          </div>

          <div className={styles.underBox}>
            <CustomButton
              variant='secondary'
              className={styles.btn}
              withArrows={false}
              onClick={() => window.open(pdf, '_blank')}
            >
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
