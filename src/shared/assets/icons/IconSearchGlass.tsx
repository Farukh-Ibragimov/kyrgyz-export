import { TIconProps } from '../types/types';
import { FC } from 'react';

export const IconSearchGlass: FC<TIconProps> = ({ width = 24, height = 24, color = '#060606' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <circle cx='11.498' cy='11.5' r='9.5' stroke={color} stroke-width='1.2' />
      <path d='M18.498 18.5L21.998 22' stroke={color} stroke-width='1.5' stroke-linecap='round' />
    </svg>
  );
};
