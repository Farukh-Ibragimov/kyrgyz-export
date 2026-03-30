import { TIconProps } from '../types/types';
import { FC } from 'react';

export const IconPaginationLeft: FC<TIconProps> = ({
  width = 8,
  height = 13,
  color = '#060606',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 8 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M7.13395 1.05875L6.07295 -0.00124931L0.29395 5.77575C0.200796 5.86832 0.126867 5.97839 0.0764193 6.09964C0.0259713 6.22089 0 6.35092 0 6.48225C0 6.61358 0.0259713 6.74361 0.0764193 6.86486C0.126867 6.98611 0.200796 7.09618 0.29395 7.18875L6.07295 12.9688L7.13295 11.9087L1.70895 6.48375L7.13395 1.05875Z'
        fill={color}
      />
    </svg>
  );
};
