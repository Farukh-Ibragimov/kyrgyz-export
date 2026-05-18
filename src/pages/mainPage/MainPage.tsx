import React, { Suspense } from 'react';
import { MainHero } from '@modules/main-hero-block/main-hero/MainHero';
import { ServicesCards } from '@modules/main-hero-block/services-cards-block/index';
import { Statistics } from '@modules/main-hero-block/statistics-block/index';

const LazyBenefits = React.lazy(() => import('@modules/main-hero-block/benefits-block/index').then(module => ({ default: module.Benefits })));
const LazyExhibitions = React.lazy(() => import('@modules/main-hero-block/exhibitions-block/index').then(module => ({ default: module.Exhibitions })));
const LazyHowToStart = React.lazy(() => import('@modules/main-hero-block/how-to-start-block/index').then(module => ({ default: module.HowToStart })));
const LazyNewsEvents = React.lazy(() => import('@modules/main-hero-block/news-events-block/index').then(module => ({ default: module.NewsEvents })));

export const MainPage = () => {
  return (
    <div className='main-page'>
      <MainHero />
      <ServicesCards />
      <Statistics />
      
      <Suspense fallback={null}>
        <LazyNewsEvents />
        <LazyExhibitions />
        <LazyBenefits />
        <LazyHowToStart />
      </Suspense>
    </div>
  );
};
