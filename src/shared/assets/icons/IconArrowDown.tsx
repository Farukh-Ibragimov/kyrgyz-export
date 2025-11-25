import type { FC } from 'react'
import type { TIconProps } from 'src/typings/types'

export const IconArrowDown: FC<TIconProps> = ({
  width = 13,
  height = 8,
  color = '#000000',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 13 8'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path 
        d='M11.91 -0.00113773L12.97 1.05986L7.193 6.83886C7.10043 6.93202 6.99036 7.00595 6.86911 7.05639C6.74786 7.10684 6.61783 7.13281 6.4865 7.13281C6.35517 7.13281 6.22514 7.10684 6.10389 7.05639C5.98264 7.00595 5.87257 6.93202 5.78 6.83886L0 1.05986L1.06 -0.000137806L6.485 5.42386L11.91 -0.00113773Z'
        fill={color}
      />
    </svg>
  )
}
