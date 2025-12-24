import { MainHero } from '@modules/main-hero-block'
import { Benefits } from '@modules/main-hero-block/benefits-block'
import { Exhibitions } from '@modules/main-hero-block/exhibitions-block'
import { HowToStart } from '@modules/main-hero-block/how-to-start-block'
import { NewsEvents } from '@modules/main-hero-block/news-events-block'
import { ServicesCards } from '@modules/main-hero-block/services-cards-block'
import { Statistics } from '../../modules/main-hero-block/statistics-block/components/statistics/Statistics'

export const MainPage = () => {
  return (
    <div className='main-page'>
      <MainHero />
      <ServicesCards />
      <Statistics />
      <NewsEvents />
      <Exhibitions />
      <Benefits />
      <HowToStart />
    </div>
  )
}
