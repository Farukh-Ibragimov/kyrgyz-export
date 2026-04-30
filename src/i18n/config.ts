import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ru from './locales/ru.json';
import en from './locales/en.json';
import ky from './locales/ky.json';

const resources = {
  ru: { translation: ru },
  en: { translation: en },
  ky: { translation: ky },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('lang') || 'ru',
  fallbackLng: 'ru',
  debug: false,
  interpolation: {
    escapeValue: false,
  },
});

const currentLang = i18n.language;
if (currentLang !== localStorage.getItem('lang')) {
  localStorage.setItem('lang', currentLang);
}

export default i18n;
