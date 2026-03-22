import {
  Benefits,
  Exhibitions,
  HowToStart,
  MainHero,
  NewsEvents,
  ServicesCards,
  Statistics,
} from '@modules/main-hero-block';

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
  );
};
