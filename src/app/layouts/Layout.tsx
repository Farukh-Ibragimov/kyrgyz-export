import { Footer } from '@modules/footer';
import { Header } from '@modules/header';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { useAccessibilityStore } from '@shared/store/accessibilityStore';
import { FloatingButton } from '@shared/ui/floatinButton/FloatingButton';
import { UltraFastApp } from '../../core/components/UltraFastApp';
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
    <UltraFastApp>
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
    </UltraFastApp>
  );
};
