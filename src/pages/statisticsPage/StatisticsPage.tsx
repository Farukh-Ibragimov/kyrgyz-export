import { StatisticsHero } from '@modules/statistics-hero-block'
import { StatisticsDescription } from '@modules/statistics-hero-block/statistics-description-block'

export const StatisticsPage = () => {
  return (
    <div className='statistics-page'>
      <StatisticsHero />
      <StatisticsDescription />
    </div>
  )
}
