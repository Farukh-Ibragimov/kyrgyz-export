import { TIconProps } from '../types/types';
import { FC } from 'react';

export const IconPaginationRight: FC<TIconProps> = ({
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
        d='M0.000815392 1.05875L1.06182 -0.00124931L6.84082 5.77575C6.93397 5.86832 7.0079 5.97839 7.05835 6.09964C7.10879 6.22089 7.13477 6.35092 7.13477 6.48225C7.13477 6.61358 7.10879 6.74361 7.05835 6.86486C7.0079 6.98611 6.93397 7.09618 6.84082 7.18875L1.06182 12.9688L0.00181532 11.9087L5.42582 6.48375L0.000815392 1.05875Z'
        fill={color}
      />
    </svg>
  );
};
