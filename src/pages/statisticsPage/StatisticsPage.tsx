import { StatisticsHero } from '@modules/statistics-hero-block'
import { LinksBlock } from '@modules/statistics-hero-block/components/links-block/LinksBlock'
import { StatisticsDescription } from '@modules/statistics-hero-block/statistics-description-block'
import { images } from '@shared/constants/consts'
import { ImageSlider } from '@shared/ui/image-slider/view/ImageSlider'

export const StatisticsPage = () => {
  return (
    <div className='statistics-page'>
      <StatisticsHero />
      <StatisticsDescription />
      <ImageSlider images={images} />
      <LinksBlock />
    </div>
  )
}
