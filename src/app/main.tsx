import { router } from './routes/router';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';
import { TextToSpeechInitializer } from '../components/TextToSpeechInitializer';
import { HeaderFooterProvider } from '../shared/contexts/HeaderFooterContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import '../i18n/config';
import './styles/global.scss';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: true,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <AccessibilityProvider>
      <HeaderFooterProvider>
        <TextToSpeechInitializer />
        <RouterProvider router={router()} />
      </HeaderFooterProvider>
    </AccessibilityProvider>
  </QueryClientProvider>,
);
