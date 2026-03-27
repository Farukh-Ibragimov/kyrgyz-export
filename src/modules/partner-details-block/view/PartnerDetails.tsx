import styles from './PartnerDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { FC } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { usePartner } from '@hooks/usePartners';

export const PartnerDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: partner, isLoading, error } = usePartner(Number(id));

  if (isLoading) {
    return (
      <section>
        <Container className={styles.container}>
          <Typography variant='body'>Загрузка...</Typography>
        </Container>
      </section>
    );
  }

  if (error || !partner) {
    return <Navigate to='/partners' replace />;
  }

  const { title, description, images, country_name, details } = partner;

  const imageUrls = images?.map((img: any) => img.image) || [];
  const firstDetail = details?.[0];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['partners', title || 'Партнер']} />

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
