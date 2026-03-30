import { Footer } from '@modules/footer';
import { Header } from '@modules/header';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import '@shared/lib/i18n/18n';
import { useAccessibilityStore } from '@shared/store/accessibilityStore';
import { FloatingButton } from '@shared/ui/floatinButton/FloatingButton';
import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppLoading } from '@hooks/useAppLoading';

export const Layout = () => {
  const isLowVisionMode = useAccessibilityStore((state) => state.isLowVisionMode);
  const { isLoading } = useAppLoading(800);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.body.classList.toggle('low-vision', isLowVisionMode);
  }, [isLowVisionMode]);

  if (isLoading) {
    return <LoadingPage />;
  }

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
