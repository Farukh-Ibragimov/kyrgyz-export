import styles from './AnalyticsDetailPage.module.scss';
import { FC, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useAnalyticsProductDetail } from '@hooks/useAnalytics';
import { BreadCrumbs, Container, CustomButton, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { LoadingBlock } from '@modules/loading-module';

export const AnalyticsDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: productDetail, isLoading, error } = useAnalyticsProductDetail(Number(id));

  const analyticsItem = useMemo(() => {
    if (!productDetail) return null;
    return {
      ...productDetail,
      fullDesc: productDetail.details?.[0]?.description || productDetail.description,
      date: productDetail.date,
      title: productDetail.title,
      images: productDetail.images.map((img) => img.image),
      period: productDetail.period,
      location: productDetail.location,
      participants: productDetail.participants,
      card_category: productDetail.card_category,
      sector: productDetail.sector,
      country: productDetail.country,
      status: productDetail.status,
      month: productDetail.month,
      category: productDetail.category,
    };
  }, [productDetail]);

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !productDetail || !analyticsItem) {
    return <Navigate to='/analytics' replace />;
  }

  const { title, date, fullDesc, images, period, location, participants, card_category, sector, country, status, month, category } = analyticsItem;

  const socialIconsAnalyticsDetails = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['analytics', title || 'Аналитика']} />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Дата: {date}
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
            {productDetail.details && productDetail.details.length > 0 && productDetail.details[0].pdf && (
            <CustomButton 
              variant='secondary' 
              className={styles.btn} 
              withArrows={false}
              onClick={() => window.open(productDetail.details[0].pdf, '_blank')}
            >
              Скачать PDF
            </CustomButton>
          )}

            <div className={styles.icons}>
              {socialIconsAnalyticsDetails.map(({ id, Icon }) => {
                const detail = productDetail.details?.[0];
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
