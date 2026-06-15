import styles from './FloatingButton.module.scss';
import { CustomButton } from '../button/view/CustomButton';
import { IconMessage } from '@shared/assets/icons/Icons';
import { useEffect, useState } from 'react';

// номер с сайта export.gov.kg (Мобильный: +996 550 305 305)
const WHATSAPP_NUMBER = '996550305305';
const WHATSAPP_TEXT = 'Здравствуйте! У меня вопрос по экспорту.';

export const FloatingButton = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const handleMessageClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const threshold = scrollHeight * 0.03;
      const scrolled = window.scrollY;
      setIsVisible(scrolled > threshold);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {isVisible && (
        <CustomButton
          onClick={handleMessageClick}
          color='orange'
          variant='circle'
          className={styles.floatingButton}
          aria-label='Написать в WhatsApp'
        >
          <IconMessage />
        </CustomButton>
      )}
    </>
  );
};