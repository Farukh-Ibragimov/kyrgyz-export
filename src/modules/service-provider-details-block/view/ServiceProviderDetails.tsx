import styles from './ServiceProviderDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
import { FC } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useServiceProvider } from '@hooks/useServiceProviders';

export const ServiceProviderDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: provider, isLoading, error } = useServiceProvider(Number(id));

  if (isLoading) {
    return (
      <section>
        <Container className={styles.container}>
          <Typography variant='body'>Загрузка...</Typography>
        </Container>
      </section>
    );
  }

  if (error || !provider) {
    return <Navigate to='/vendors' replace />;
  }

  const { title, description, images, date, category_name, details } = provider;

  const imageUrls = images?.map((img: any) => img.image) || [];
  const firstDetail = details?.[0];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['vendors', title || 'Поставщик услуг']} />

        <div className={styles.content}>
          <div className={styles.slider}>
            <ImageSlider images={imageUrls} />
          </div>
        

          <Typography variant='h2' weight='semiBold' className={styles.title}>
            {title}
          </Typography>


          <Typography variant='body' className={styles.description}>
            <span dangerouslySetInnerHTML={{ __html: firstDetail?.description || description }} />
          </Typography>

          <div className={styles.socialIcons}>
            {firstDetail && (
              <>
                {firstDetail.whatsapp && (
                  <span onClick={() => window.open(firstDetail.whatsapp, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <IconWhatsapp className={styles.icon} />
                  </span>
                )}
                {firstDetail.telegram && (
                  <span onClick={() => window.open(firstDetail.telegram, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <IconTelegram className={styles.icon} />
                  </span>
                )}
                {firstDetail.facebook && (
                  <span onClick={() => window.open(firstDetail.facebook, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <IconFacebook className={styles.icon} />
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
