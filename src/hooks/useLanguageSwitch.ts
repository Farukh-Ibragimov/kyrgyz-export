import { useTranslation } from 'react-i18next';
import { useQueryClient } from '@tanstack/react-query';

export const useLanguageSwitch = () => {
  const { i18n } = useTranslation();
  const queryClient = useQueryClient();

  const changeLanguage = async (language: string) => {
    localStorage.setItem('lang', language);
    
    await i18n.changeLanguage(language);
    
    queryClient.invalidateQueries();
    
  };

  return {
    currentLanguage: i18n.language,
    changeLanguage,
  };
};
