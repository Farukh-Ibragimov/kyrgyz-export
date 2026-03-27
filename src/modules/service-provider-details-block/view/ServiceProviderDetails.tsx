import styles from './ServiceProviderDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, ImageSlider, Typography } from '@shared/ui';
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
            <span dangerouslySetInnerHTML={{ __html: description }} />
          </Typography>

          <div className={styles.socialIcons}>
            <IconWhatsapp className={styles.icon} />
            <IconTelegram className={styles.icon} />
            <IconFacebook className={styles.icon} />
          </div>
        </div>
      </Container>
    </section>
  );
};
