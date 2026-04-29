import styles from './RepresentativeDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, CustomButton, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
import { FC } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useSalesRepresentativeItem } from '@hooks/useTradingHouses';

export const RepresentativeDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: representative, isLoading, error } = useSalesRepresentativeItem(Number(id));

  if (isLoading) {
    return (
      <section>
        <Container className={styles.container}>
          <Typography variant='body'>Загрузка...</Typography>
        </Container>
      </section>
    );
  }

  if (error || !representative) {
    return <Navigate to='/trading-houses' replace />;
  }

  const { title, description, images, date, details } = representative;

  const imageUrls = images?.map((img: any) => img.image) || [];
  const firstDetail = details?.[0];

  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp, url: firstDetail?.whatsapp },
    { id: 'telegram', Icon: IconTelegram, url: firstDetail?.telegram },
    { id: 'facebook', Icon: IconFacebook, url: firstDetail?.facebook },
  ].filter(item => item.url);

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['trading-houses', title || 'Торговое представительство']} />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          {date && (
            <Typography variant='body' color='description-grey'>
              {date}
            </Typography>
          )}

          <Typography variant='body'>
            <div dangerouslySetInnerHTML={{ __html: firstDetail?.description || description }} />
          </Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={imageUrls} />
          </div>

          <div className={styles.underBox}>
            {firstDetail?.pdf && (
              <CustomButton 
                variant='secondary' 
                className={styles.btn} 
                withArrows={false}
                onClick={() => window.open(firstDetail.pdf, '_blank')}
              >
                Скачать PDF
              </CustomButton>
            )}

            {socialIcons.length > 0 && (
              <div className={styles.icons}>
                {socialIcons.map(({ id, Icon, url }) => (
                  <a key={id} href={url} target='_blank' rel='noopener noreferrer'>
                    <Icon />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
