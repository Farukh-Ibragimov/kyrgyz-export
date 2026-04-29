import styles from './PartnerDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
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

  const { title, description, images, details } = partner;

  const imageUrls = images?.map((img: { image: string }) => img.image) || [];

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
            <span dangerouslySetInnerHTML={{ __html: partner.details?.[0]?.description || description }} />
          </Typography>



          <div className={styles.socialIcons}>
            {partner.details && partner.details.length > 0 && (
              <>
                {partner.details[0].whatsapp && (
                  <span onClick={() => window.open(partner.details[0].whatsapp, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <IconWhatsapp className={styles.icon} />
                  </span>
                )}
                {partner.details[0].telegram && (
                  <span onClick={() => window.open(partner.details[0].telegram, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <IconTelegram className={styles.icon} />
                  </span>
                )}
                {partner.details[0].facebook && (
                  <span onClick={() => window.open(partner.details[0].facebook, '_blank')} style={{ cursor: 'pointer', display: 'inline-block' }}>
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
