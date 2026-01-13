import styles from './AutoSlider.module.scss';
import { CustomButton } from '@shared/ui/button/view/CustomButton';
import { Typography } from '@shared/ui/typography/view/Typography';
import { useState } from 'react';
import { IconArrowStick, IconArrowStickLeft } from '@shared/assets/icons/Icons';
import type { AutoSliderProps } from '../types/types';

const ITEMS_PER_PAGE = 3;

export const AutoSlider = <T,>({ title, data, renderItem }: AutoSliderProps<T>) => {
  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const [currentPage, setCurrentPage] = useState<number>(0);

  const handlePrevClick = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const handleNextClick = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1));
  };

  const formatPageNumber = (page: number) => {
    return (page + 1).toString().padStart(2, '0');
  };

  const startIndex = currentPage * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  return (
    <div className={styles.yearBlock}>
      <div className={styles.yearHeader}>
        <Typography variant='h4' className={styles.yearTitle}>
          {title}
        </Typography>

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
      </div>

      <div className={styles.cards}>
        {data.slice(startIndex, endIndex).map((item, index) => renderItem(item, index))}
      </div>
    </div>
  );
};
