import { router } from './routes/router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './styles/global.scss';
import '../i18n/config';
import { AccessibilityProvider } from '../contexts/AccessibilityContext';
import { TextToSpeechInitializer } from '../components/TextToSpeechInitializer';
import { HeaderFooterProvider } from '../shared/contexts/HeaderFooterContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: true,
    },
  },
});

const AppContent = () => {
  return <RouterProvider router={router()} />;
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <AccessibilityProvider>
      <HeaderFooterProvider>
        <TextToSpeechInitializer />
        <AppContent />
      </HeaderFooterProvider>
    </AccessibilityProvider>
  </QueryClientProvider>,
);
