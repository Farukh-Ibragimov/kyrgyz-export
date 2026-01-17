import { Footer } from '@modules/footer/view/Footer';
import { Header } from '@modules/header';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import '@shared/lib/i18n/18n';
import { FloatingButton } from '@shared/ui/floatinButton/FloatingButton';
import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
  return (
    <div className='app'>
      <FloatingButton />
      <Header />
      <main>
        <Suspense fallback={<LoadingPage />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};
