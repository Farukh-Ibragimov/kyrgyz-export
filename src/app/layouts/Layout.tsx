import { Footer } from '@modules/footer/view/Footer';
import { Header } from '@modules/header';
import { ErrorPage } from '@pages/errorPage/ErrorPage';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { paths } from '@shared/constants/consts';
import '@shared/i18n/18n';
import { FloatingButton } from '@shared/ui/floatinButton/FloatingButton';
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export const Layout = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [prevLocation, setPrevLocation] = useState(location);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const navigationEntry = performance.getEntriesByType(
      'navigation',
    )[0] as PerformanceNavigationTiming;
    const isPageRefresh =
      navigationEntry?.type === 'reload' || performance.navigation?.type === 1 || isInitialLoad;

    if (isPageRefresh) {
      const timer = setTimeout(() => {
        setLoading(false);
        setIsInitialLoad(false);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  });

  useEffect(() => {
    if (location.pathname !== prevLocation.pathname && !isInitialLoad) {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
        setPrevLocation(location);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [location, prevLocation, isInitialLoad]);

  const validRoutes = Object.values(paths);
  const isValidRoute = validRoutes.includes(location.pathname);

  return (
    <div className='app'>
      <FloatingButton />
      <Header />
      {loading ? (
        <LoadingPage />
      ) : !isValidRoute ? (
        <ErrorPage />
      ) : (
        <main>
          <Outlet />
        </main>
      )}
      <Footer />
    </div>
  );
};
