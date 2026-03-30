import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enTranslations from './locales/en.json';
import ruTranslations from './locales/ru.json';
import kyTranslations from './locales/ky.json';

const resources = {
  en: {
    translation: enTranslations,
  },
  ru: {
    translation: ruTranslations,
  },
  ky: {
    translation: kyTranslations,
  },
};

// Initialize i18n only if not already initialized
if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: 'ru', // Default language (Russian)
      fallbackLng: 'ru',
      
      interpolation: {
        escapeValue: false, // React already escapes by default
      },
      
      react: {
        useSuspense: false, // Disable suspense mode for simplicity
      },
    });
}

export default i18n;
