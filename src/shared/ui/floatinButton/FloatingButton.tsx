import styles from './FloatingButton.module.scss';
import { CustomButton } from '../button/view/CustomButton';
import { IconMessage } from '@shared/assets/icons/Icons';
import { useEffect, useState } from 'react';

export const FloatingButton = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const handleMessageClick = () => {
    window.open('https://export.gov.kg/ky', '_blank');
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
  });

  return (
    <>
      {isVisible && (
        <CustomButton
          onClick={handleMessageClick}
          color='orange'
          variant='circle'
          className={styles.floatingButton}
        >
          <IconMessage />
        </CustomButton>
      )}
    </>
  );
};
