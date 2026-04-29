import React, { Suspense } from 'react';
import { MainHero, ServicesCards, Statistics } from '@modules/main-hero-block';

const LazyBenefits = React.lazy(() => import('@modules/main-hero-block').then(module => ({ default: module.Benefits })));
const LazyExhibitions = React.lazy(() => import('@modules/main-hero-block').then(module => ({ default: module.Exhibitions })));
const LazyHowToStart = React.lazy(() => import('@modules/main-hero-block').then(module => ({ default: module.HowToStart })));
const LazyNewsEvents = React.lazy(() => import('@modules/main-hero-block').then(module => ({ default: module.NewsEvents })));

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
