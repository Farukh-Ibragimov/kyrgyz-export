import styles from './MissionDetailPage.module.scss';
import { FC, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useMissionDetail } from '@shared/hooks/useMainPageData';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';

export const MissionDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: missionDetail, isLoading, error } = useMissionDetail(Number(id));

  const missionItem = useMemo(() => {
    if (!missionDetail) return null;
    return {
      ...missionDetail,
      fullDesc: missionDetail.description,
      date: missionDetail.date,
      title: missionDetail.title,
      images: missionDetail.images.map((img) => img.image),
    };
  }, [missionDetail]);

  if (isLoading) {
    return <div>Loading mission detail...</div>;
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
        <BreadCrumbs color='black' />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Дата: {date}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Период: {missionDetail.period}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Место: {missionDetail.location}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Категория: {missionDetail.card_category}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Сектор: {missionDetail.sector}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Страна: {missionDetail.country}
          </Typography>

          <Typography variant='body' color='description-grey'>
            Статус: {missionDetail.status}
          </Typography>

          <Typography variant='body' className={styles.participants}>
            <div dangerouslySetInnerHTML={{ __html: missionDetail.participants }} />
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
              {socialIconsMissionDetails.map(({ id, Icon }) => (
                <Icon key={id} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
