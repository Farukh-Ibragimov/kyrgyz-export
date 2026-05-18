import { Suspense } from 'react';
import { router } from './routes/router';
import { QueryProvider } from './providers/QueryProvider';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';
import { TextToSpeechInitializer } from '../components/TextToSpeechInitializer';
import { HeaderFooterProvider } from '../shared/contexts/HeaderFooterContext';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '../i18n/config';
import './styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <QueryProvider>
    <AccessibilityProvider>
      <HeaderFooterProvider>
        <TextToSpeechInitializer />
        <Suspense fallback={<div>Loading...</div>}>
          <RouterProvider router={router()} />
        </Suspense>
      </HeaderFooterProvider>
    </AccessibilityProvider>
  </QueryProvider>,
);
