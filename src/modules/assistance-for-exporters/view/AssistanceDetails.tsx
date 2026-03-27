import styles from './AssistanceDetails.module.scss';
import { IconTelegram, IconWhatsapp, IconFacebook } from '@shared/assets/icons';
import { BreadCrumbs, Container, CustomButton, ImageSlider, Typography } from '@shared/ui';
import { FC } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useAssistanceCardById } from '@hooks/useAssistanceExporters';

export const AssistanceDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: cardItem, isLoading, error } = useAssistanceCardById(Number(id));

  if (isLoading) {
    return (
      <section>
        <Container className={styles.container}>
          <Typography variant='body'>Загрузка...</Typography>
        </Container>
      </section>
    );
  }

  if (error || !cardItem) {
    return <Navigate to='/assistance' replace />;
  }

  const { title, date, description, images, details } = cardItem;

  // Преобразуем изображения из API в формат для ImageSlider
  const imageUrls = images?.map((img: any) => img.image) || [];

  // Получаем детали первого элемента (если есть)
  const detail = details?.[0];

  const socialIcons = [
    { id: 'whatsapp', Icon: IconWhatsapp, link: detail?.whatsapp },
    { id: 'telegram', Icon: IconTelegram, link: detail?.telegram },
    { id: 'facebook', Icon: IconFacebook, link: detail?.facebook },
  ].filter(item => item.link);

  return (
    <section>
      <Container className={styles.container}>
        <BreadCrumbs color='black' paths={['assistForHelpers', title || 'Помощь экспортерам']} />

        <div className={styles.upperBox}>
          <Typography variant='h2' weight='semiBold'>
            {title}
          </Typography>

          {date && (
            <Typography variant='body' color='description-grey'>
              Опубликовано: {date}
            </Typography>
          )}

          <Typography variant='body'>
            <div dangerouslySetInnerHTML={{ __html: description }} />
          </Typography>
        </div>

        <div className={styles.foot}>
          <div className={styles.middleBox}>
            <ImageSlider images={imageUrls} />
          </div>

          <div className={styles.underBox}>
            {detail?.pdf && (
              <CustomButton 
                variant='secondary' 
                className={styles.btn} 
                withArrows={false}
                onClick={() => window.open(detail.pdf, '_blank')}
              >
                Скачать PDF
              </CustomButton>
            )}

            {socialIcons.length > 0 && (
              <div className={styles.icons}>
                {socialIcons.map(({ id, Icon, link }) => (
                  <a key={id} href={link} target='_blank' rel='noreferrer'>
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
