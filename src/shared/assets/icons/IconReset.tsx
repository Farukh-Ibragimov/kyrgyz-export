import type { FC } from 'react'
import type { TIconProps } from 'src/typings/types'

export const IconReset: FC<TIconProps> = ({
  width = 22,
  height = 22,
  color = '#0066B3',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 22 22'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M18.3332 6.81138C16.8907 4.28243 14.1197 2.6209 10.9999 2.6209C9.34231 2.6209 7.72194 3.11244 6.3437 4.03335C4.96546 4.95426 3.89125 6.26319 3.25691 7.7946C2.62258 9.32602 2.45661 11.0112 2.77999 12.6369C3.10337 14.2626 3.90158 15.756 5.07368 16.9281C6.24577 18.1002 7.73912 18.8984 9.36486 19.2218C10.9906 19.5452 12.6757 19.3792 14.2072 18.7448C15.7386 18.1105 17.0475 17.0363 17.9684 15.6581C18.8893 14.2798 19.3809 12.6595 19.3809 11.0019'
        stroke={color}
        stroke-width='1.2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
      <path
        d='M14.1416 6.8125H18.332V2.62202'
        stroke={color}
        stroke-width='1.2'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  )
}
