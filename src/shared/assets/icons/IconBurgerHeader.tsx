import { TIconProps } from '../types/types';
import { FC } from 'react';

export const IconBurgerHeader: FC<TIconProps> = ({ width = 21, height = 15 }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 21 15'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M20.0996 13.6016H0.599609M20.0996 7.10156H0.599609M20.0996 0.601562H0.599609'
        stroke='black'
        stroke-width='1.2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};
