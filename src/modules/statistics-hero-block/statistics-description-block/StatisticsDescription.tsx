import styles from './StatisticsDescription.module.scss';
import DemoVideo from '@shared/assets/videos/demo-video.mp4';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const StatisticsDescription: React.FC = () => {
  return (
    <section className={styles.description}>
      <Container className={styles.container}>
        {/* Левый блок с текстом */}
        <div className={styles.content}>
          <Typography variant='h6' className={styles.title}>
            Статистика
          </Typography>
          <Typography variant='body' weight='regular' className={styles.text}>
            Экспорт — это вывоз товаров и услуг из одной страны в другую для продажи. Он играет
            важную роль в экономике, потому что помогает странам получать прибыль и развивать
            производство. По статистике, за последние годы объём мирового экспорта значительно
            вырос. Основными экспортёрами в мире являются Китай, США и Германия. Китай экспортирует
            в основном электронику, одежду и технику. США продают за границу машины, самолёты и
            продукты питания. Германия известна экспортом автомобилей и промышленного оборудования.
            <br />
            Многие развивающиеся страны также увеличивают свой экспорт, особенно
            сельскохозяйственной продукции и минеральных ресурсов. Экспорт помогает создавать
            рабочие места и укреплять экономику.
            <br />
            Экспорт имеет большое значение для развития государства. Когда страна продаёт свои
            товары за границу, она получает иностранную валюту, что помогает укрепить экономику.
            <br />
            Кроме того, экспорт стимулирует развитие новых технологий и улучшает качество продукции,
            ведь чтобы успешно продавать товары на мировом рынке, нужно соответствовать
            международным стандартам.
            <br />
            Также экспорт способствует сотрудничеству между странами. Благодаря торговле создаются
            партнёрские отношения, открываются новые рынки и возможности для инвестиций. Чем больше
            страна экспортирует, тем выше её авторитет и влияние в мировой экономике.
          </Typography>
        </div>

        {/* Правый блок с видео */}
        <div className={styles.videoContainer}>
          <video
            className={styles.video}
            controls
            controlsList='nodownload'
            autoPlay
            muted
            loop
            playsInline
            poster='/images/statistics-video-poster.jpg'
          >
            <source src={DemoVideo} type='video/mp4' />
            Ваш браузер не поддерживает видео
          </video>
        </div>
      </Container>
    </section>
  );
};
