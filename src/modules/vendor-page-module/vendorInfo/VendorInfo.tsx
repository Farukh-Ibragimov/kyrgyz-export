import styles from './VendorInfo.module.scss';
import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs';
import { SocialLinks, Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider';
import { FC } from 'react';

const sliderImg = [
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
  'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
];

export const VendorInfo: FC = () => {
  return (
    <section className={styles.vendorInfo}>
      <Container>
        <BreadCrumbs color='black' />
        <div className={styles.slider}>
          <ImageSlider images={sliderImg} />
        </div>
        <Typography variant='h5'>Заголовок (до 120 символов)</Typography>
        <Typography className={styles.description} variant='body' weight='regular'>
          Полное описание (до 10 000 символов)
          <br />
          Сегодня основными поставщиками текстиля в Европу являются Китай, Индия, Турция и
          Бангладеш. Однако в последние годы Европа всё чаще обращает внимание на новые направления,
          в том числе на страны Центральной Азии — Кыргызстан, Узбекистан и Казахстан. Европейские
          потребители становятся более требовательными и всё чаще выбирают бренды, которые заботятся
          об окружающей среде, используют органические ткани и прозрачные производственные процессы.
          Это открывает новые возможности для экспортёров, способных предложить качественные и
          устойчивые решения. <br /> Экспортёры из Центральной Азии обладают рядом преимуществ.
          Во-первых, это низкие производственные затраты и наличие квалифицированных работников,
          особенно в сфере ручного труда. Во-вторых, гибкость в производстве небольших партий
          позволяет быстро адаптироваться под запросы европейского рынка. Кроме того, этнический
          дизайн и уникальные узоры, характерные для региона, могут привлечь внимание европейских
          покупателей, ищущих оригинальные изделия с культурным характером. Развитие транспортных
          коридоров и логистических маршрутов через Казахстан и Узбекистан также способствует
          ускорению поставок и снижению расходов на доставку. <br />
          Однако для успешного выхода на европейский рынок необходимо учитывать важные требования.
          Продукция должна соответствовать стандартам безопасности и качества, включая сертификацию
          EU REACH и OEKO-TEX. Большое значение имеет соблюдение принципов устойчивого производства,
          экологичной упаковки и прозрачности цепочки поставок. Участие в международных выставках,
          таких как Première Vision во Франции, а также продвижение бренда через онлайн-платформы
          помогает повысить узнаваемость и установить деловые связи с европейскими партнёрами.
        </Typography>

        <SocialLinks />
      </Container>
    </section>
  );
};
