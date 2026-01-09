import { StatisticsHero } from '@modules/statistics-hero-block'
import { LinksBlock } from '@modules/statistics-hero-block/components/links-block/LinksBlock'
import { StatisticsDescription } from '@modules/statistics-hero-block/statistics-description-block'
import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider'

export const StatisticsPage = () => {
  const sliderImg = [
    'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
    'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
    'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
    'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
    'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
    'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
    'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
    'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
    'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
    'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
    'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
    'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
    'https://endowmentsinvestingchallenge.com/wp-content/uploads/2025/10/RFP-image-960x660-1.jpg',
    'https://d3vdhmy3teu986.cloudfront.net/strapi/wesley_tingey_sn_NHKZ_m_Gf_E_unsplash_1_f9ea924b14.webp',
    'https://news.store.rambler.ru/img/2e457dd8b8f3f02e9961a4c5aafa27c6?img-format=auto&img-1-resize=height:700,fit:max',
  ]
  return (
    <div className="statistics-page">
      <StatisticsHero />
      <StatisticsDescription />
      <ImageSlider images={sliderImg} />
      <LinksBlock />
    </div>
  )
}
