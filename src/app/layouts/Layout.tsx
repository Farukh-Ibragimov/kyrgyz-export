import { useAppLoading } from '@hooks/useAppLoading';
import { Footer } from '@modules/footer';
import { Header } from '@modules/header';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { useAccessibilityStore } from '@shared/store/accessibilityStore';
import { FloatingButton } from '@shared/ui/floatinButton/FloatingButton';
import { ScrollToTopButton } from '@shared/ui/scrollToTopButton/ScrollToTopButton';
import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { UltraFastApp } from '../../core/components/UltraFastApp';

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
    <UltraFastApp>
      <div className='app'>
        <FloatingButton />
        <Header />
        <main>
          <Suspense fallback={<LoadingPage />}>
            <Outlet />
          </Suspense>
        </main>
        <ScrollToTopButton />
        <Footer />
      </div>
    </UltraFastApp>
  );
};
