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

  const { title, description, images, details } = provider;

  const imageUrls = images?.map((img: any) => img.image) || [];
  const firstDetail = details?.[0];

  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp, link: firstDetail?.whatsapp },
    { id: 'telegram', Icon: IconTelegram, link: firstDetail?.telegram },
    { id: 'facebook', Icon: IconFacebook, link: firstDetail?.facebook },
  ].filter((item) => item.link);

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

          {socialIcons.length > 0 && (
            <div className={styles.socialIcons}>
              {socialIcons.map(({ id, Icon, link }) => (
                <a key={id} href={link} target='_blank' rel='noreferrer'>
                  <Icon className={styles.icon} />
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};