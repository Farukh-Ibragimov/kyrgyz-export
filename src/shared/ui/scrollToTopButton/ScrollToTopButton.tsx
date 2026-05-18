import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CustomButton } from '../button/view/CustomButton';
import styles from './ScrollToTopButton.module.scss';

const SCROLL_VISIBILITY_OFFSET = 320;

export const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrameId: number | null = null;

    const updateVisibility = () => {
      if (animationFrameId) return;

      animationFrameId = window.requestAnimationFrame(() => {
        setIsVisible(window.scrollY > SCROLL_VISIBILITY_OFFSET);
        animationFrameId = null;
      });
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);

      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <CustomButton
      aria-label='Вернуться наверх'
      className={styles.scrollToTopButton}
      color='orange'
      title='Наверх'
      variant='primary'
      onClick={handleScrollToTop}
      withArrows={false}
    >
      <span className={styles.label}>Наверх</span>
      <ArrowUp aria-hidden='true' size={20} strokeWidth={2.4} />
    </CustomButton>
  );
};
