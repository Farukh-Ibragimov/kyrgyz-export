import styles from './AnalyticsDetailPage.module.scss';
import { FC, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAnalyticsProductDetail } from '@shared/hooks/useMainPageData';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';

export const AnalyticsDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: productDetail, isLoading, error } = useAnalyticsProductDetail(Number(id));

  const analyticsItem = useMemo(() => {
    if (!productDetail) return null;
    return {
      ...productDetail,
      fullDesc: productDetail.description,
      date: productDetail.date,
      title: productDetail.title,
      images: productDetail.images.map((img) => img.image),
    };
  }, [productDetail]);

  if (isLoading) {
    return <div>Loading analytics detail...</div>;
  }

  if (error || !productDetail || !analyticsItem) {
    return <Navigate to='/analytics' replace />;
  }

  const { title, date, fullDesc, images } = analyticsItem;

  const socialIconsAnalyticsDetails = [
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
            Дата: {date}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Категория: {productDetail.category}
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
            <CustomButton variant='secondary' className={styles.btn} withArrows={false}>
              Скачать PDF
            </CustomButton>

            <div className={styles.icons}>
              {socialIconsAnalyticsDetails.map(({ id, Icon }) => (
                <Icon key={id} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
