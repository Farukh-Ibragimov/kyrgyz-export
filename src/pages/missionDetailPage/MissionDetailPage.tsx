import styles from './MissionDetailPage.module.scss';
import { FC, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useMissionDetail } from '@hooks/useMission';
import { BreadCrumbs, Container, CustomButton, Typography } from '@shared/ui';
import { ImageSlider } from '@shared/ui/components';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { LoadingBlock } from '@modules/loading-module';

export const MissionDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: missionDetail, isLoading, error } = useMissionDetail(Number(id));

  const missionItem = useMemo(() => {
    if (!missionDetail) return null;
    return {
      ...missionDetail,
      fullDesc: missionDetail.details?.[0]?.description || missionDetail.description,
      date: missionDetail.date,
      title: missionDetail.title,
      images: missionDetail.images.map((img) => img.image),
    };
  }, [missionDetail]);

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !missionDetail || !missionItem) {
    return <Navigate to='/exhibitions' replace />;
  }

  const { title, date, fullDesc, images } = missionItem;

  const socialIconsMissionDetails = [
    { id: 'whatsapp', Icon: IconWhatsapp },
    { id: 'telegram', Icon: IconTelegram },
    { id: 'facebook', Icon: IconFacebook },
  ];

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['exhibitions', title || 'Миссия']} />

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
            {missionDetail.details &&
              missionDetail.details.length > 0 &&
              missionDetail.details[0].pdf && (
                <CustomButton
                  variant='secondary'
                  className={styles.btn}
                  withArrows={false}
                  onClick={() => window.open(missionDetail.details[0].pdf, '_blank')}
                >
                  Скачать PDF
                </CustomButton>
              )}

            <div className={styles.icons}>
              {socialIconsMissionDetails.map(({ id, Icon }) => {
                const detail = missionDetail.details?.[0];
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
