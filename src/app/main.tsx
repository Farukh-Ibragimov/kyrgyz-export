import { router } from './routes/router';
import { QueryProvider } from './providers/QueryProvider';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';
import { TextToSpeechInitializer } from '../components/TextToSpeechInitializer';
import { HeaderFooterProvider } from '../shared/contexts/HeaderFooterContext';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '../i18n/config';
import './styles/global.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryProvider>
    <AccessibilityProvider>
      <HeaderFooterProvider>
        <TextToSpeechInitializer />
        <RouterProvider router={router()} />
      </HeaderFooterProvider>
    </AccessibilityProvider>
  </QueryProvider>,
);
