import styles from './Pagintaion.module.scss';
import { IconPaginationLeft, IconPaginationRight } from '@shared/assets/icons/Icons';
import { Typography } from '@shared/ui/typography/view/Typography';
import classNames from 'classnames';
import type { PaginationProps } from '../types/types';
import type { FC } from 'react';

export const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  const getPagination = (): Array<number | 'dots'> => {
    const pages: Array<number | 'dots'> = [];

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, 'dots', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, 'dots', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, 'dots', currentPage - 1, currentPage, currentPage + 1, 'dots', totalPages);
    }

    return pages;
  };

  const pages = getPagination();

  return (
    <div className={classNames(styles.pagination, className)}>
      {/* PREV */}
      <button
        type='button'
        className={classNames(styles.pageBtn, {
          [styles.disabled]: currentPage === 1,
        })}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <IconPaginationLeft />
      </button>

      {pages.map((page, index) =>
        page === 'dots' ? (
          <span key={`dots-${index}`} className={styles.dots}>
            …
          </span>
        ) : (
          <button
            key={page}
            type='button'
            className={classNames(styles.pageBtn, {
              [styles.activePage]: page === currentPage,
            })}
            onClick={() => onPageChange(page)}
            disabled={page === currentPage}
          >
            <Typography variant='btn' color={page === currentPage ? 'white' : 'black'}>
              {page}
            </Typography>
          </button>
        ),
      )}

      {/* NEXT */}
      <button
        type='button'
        className={classNames(styles.pageBtn, {
          [styles.disabled]: currentPage === totalPages,
        })}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <IconPaginationRight />
      </button>
    </div>
  );
};
