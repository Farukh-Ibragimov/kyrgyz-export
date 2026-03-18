import styles from './AutoSlider.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { useState, useEffect, useRef } from 'react';
import { IconArrowStick, IconArrowStickLeft } from '@shared/assets/icons/Icons';
import type { AutoSliderProps } from '../types/types';

export const AutoSlider = <T,>({ title, data, renderItem }: AutoSliderProps<T>) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [touchStart, setTouchStart] = useState<number>(0);
  const [touchEnd, setTouchEnd] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const isMobile = windowWidth <= 720;
  const isTablet = windowWidth <= 1030 && windowWidth > 720;
  const getItemsPerPage = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
  };
  const itemsPerPage = getItemsPerPage();
  const totalPages = Math.ceil(data.length / itemsPerPage);
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  useEffect(() => {
    setCurrentPage(0);
  }, [itemsPerPage]);
  const handlePrevClick = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };
  const handleNextClick = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe && currentPage < totalPages - 1) {
      handleNextClick();
    }
    if (isRightSwipe && currentPage > 0) {
      handlePrevClick();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };
  const formatPageNumber = (page: number) => {
    return (page + 1).toString().padStart(2, '0');
  };
  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <div className={styles.yearBlock}>
      <div className={styles.yearHeader}>
        <Typography variant='h4' className={styles.yearTitle}>
          {title}
        </Typography>
        {!isMobile && (
          <div className={styles.yearNavigation}>
            <CustomButton
              color='blue'
              variant='circle'
              onClick={handlePrevClick}
              disabled={currentPage === 0}
              className={styles.navButton}
            >
              <IconArrowStickLeft width={15} height={11} color='white' />
            </CustomButton>

            <div className={styles.pageInfo}>
              <span className={styles.currentPage}>{formatPageNumber(currentPage)}</span>
              <span className={styles.pageSeparator}>/</span>
              <span className={styles.totalPages}>{formatPageNumber(totalPages - 1)}</span>
            </div>

            <CustomButton
              color='blue'
              variant='circle'
              onClick={handleNextClick}
              disabled={currentPage === totalPages - 1}
              className={styles.navButton}
            >
              <IconArrowStick color='white' />
            </CustomButton>
          </div>
        )}
      </div>
      <div
        ref={cardsRef}
        className={styles.cards}
        onTouchStart={isMobile ? handleTouchStart : undefined}
        onTouchMove={isMobile ? handleTouchMove : undefined}
        onTouchEnd={isMobile ? handleTouchEnd : undefined}
      >
        {data.slice(startIndex, endIndex).map((item, index) => renderItem(item, index))}
      </div>

      {isMobile && totalPages > 1 && (
        <div className={styles.dotsContainer}>
          {Array.from({ length: totalPages }).map((_, index) => (
            <div
              key={index}
              className={`${styles.dot} ${currentPage === index ? styles.active : ''}`}
              onClick={() => setCurrentPage(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
