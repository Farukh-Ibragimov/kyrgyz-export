import type { FC } from 'react';
import type { TIconProps } from '../types/types';

export const IconArrowDown: FC<TIconProps> = ({ width = 13, height = 8, color = '#000000' }) => {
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
  );
};

export const IconArrowRight: FC<TIconProps> = ({ width = 18, height = 36, color = '#FDFDFD' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 18 36'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M3.67798 9.86937L5.26948 8.27937L13.938 16.9449C14.0777 17.0837 14.1886 17.2488 14.2643 17.4307C14.3399 17.6126 14.3789 17.8076 14.3789 18.0046C14.3789 18.2016 14.3399 18.3967 14.2643 18.5785C14.1886 18.7604 14.0777 18.9255 13.938 19.0644L5.26948 27.7344L3.67948 26.1444L11.8155 18.0069L3.67798 9.86937Z'
        fill={color}
      />
    </svg>
  );
};

export const IconCall: FC<TIconProps> = ({ width = 15, height = 15, color = '#FFFFFF' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 15 15'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M1.78469 7.2298C1.15268 6.12777 0.847508 5.22788 0.663501 4.3157C0.391358 2.96661 1.01415 1.64877 2.04586 0.807878C2.48191 0.452484 2.98176 0.573908 3.23961 1.03649L3.82173 2.08083C4.28314 2.90861 4.51384 3.32249 4.46808 3.76129C4.42232 4.20009 4.11119 4.55747 3.48893 5.27223L1.78469 7.2298ZM1.78469 7.2298C3.06395 9.46041 5.0715 11.4691 7.3047 12.7498M7.3047 12.7498C8.40674 13.3818 9.30662 13.687 10.2188 13.871C11.5679 14.1431 12.8857 13.5204 13.7266 12.4886C14.082 12.0526 13.9606 11.5527 13.498 11.2949L12.4537 10.7128C11.6259 10.2514 11.212 10.0207 10.7732 10.0664C10.3344 10.1122 9.97703 10.4233 9.26227 11.0456L7.3047 12.7498Z'
        stroke={color}
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconEye: FC<TIconProps> = ({ width = 22, height = 16, color = '#060606' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 22 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M13.75 7.75C13.75 8.54565 13.4339 9.30871 12.8713 9.87132C12.3087 10.4339 11.5456 10.75 10.75 10.75C9.95435 10.75 9.19129 10.4339 8.62868 9.87132C8.06607 9.30871 7.75 8.54565 7.75 7.75C7.75 6.95435 8.06607 6.19129 8.62868 5.62868C9.19129 5.06607 9.95435 4.75 10.75 4.75C11.5456 4.75 12.3087 5.06607 12.8713 5.62868C13.4339 6.19129 13.75 6.95435 13.75 7.75Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M0.75 7.75C2.35 3.653 6.086 0.75 10.75 0.75C15.414 0.75 19.15 3.653 20.75 7.75C19.15 11.847 15.414 14.75 10.75 14.75C6.086 14.75 2.35 11.847 0.75 7.75Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconLocation: FC<TIconProps> = ({ width = 16, height = 16, color = '#FFFFFF' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M9.0785 14.2433C8.78937 14.514 8.40293 14.6654 8.00075 14.6654C7.59856 14.6654 7.21212 14.514 6.92299 14.2433C4.27535 11.7494 0.727175 8.96331 2.45751 4.91847C3.39309 2.73147 5.6389 1.33203 8.00075 1.33203C10.3626 1.33203 12.6084 2.73147 13.544 4.91847C15.2721 8.95821 11.7327 11.7579 9.0785 14.2433Z'
        stroke={color}
        strokeWidth='1.2'
      />
      <path
        d='M10.3346 7.33333C10.3346 8.622 9.28997 9.66667 8.0013 9.66667C6.71264 9.66667 5.66797 8.622 5.66797 7.33333C5.66797 6.04467 6.71264 5 8.0013 5C9.28997 5 10.3346 6.04467 10.3346 7.33333Z'
        stroke={color}
        strokeWidth='1.2'
      />
    </svg>
  );
};

export const IconMail: FC<TIconProps> = ({ width = 16, height = 16, color = '#FFFFFF' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M1.33398 4L5.94267 6.61131C7.64172 7.57401 8.35959 7.57401 10.0586 6.61131L14.6673 4'
        stroke={color}
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
      <path
        d='M1.34449 8.98245C1.38808 11.0261 1.40987 12.048 2.16396 12.8049C2.91804 13.5619 3.96754 13.5883 6.06654 13.641C7.36019 13.6735 8.64111 13.6735 9.93477 13.641C12.0338 13.5883 13.0833 13.5619 13.8374 12.8049C14.5914 12.048 14.6132 11.0261 14.6568 8.98245C14.6708 8.32532 14.6708 7.67208 14.6568 7.01496C14.6132 4.97127 14.5914 3.94943 13.8374 3.19247C13.0833 2.43552 12.0338 2.40915 9.93477 2.35641C8.64111 2.32391 7.36019 2.3239 6.06653 2.35641C3.96754 2.40914 2.91804 2.43551 2.16395 3.19246C1.40987 3.94942 1.38808 4.97126 1.34449 7.01495C1.33048 7.67207 1.33048 8.32532 1.34449 8.98245Z'
        stroke={color}
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
    </svg>
  );
};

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

export const IconReset: FC<TIconProps> = ({ width = 22, height = 22, color = '#0066B3' }) => {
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
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M14.1416 6.8125H18.332V2.62202'
        stroke={color}
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconMessage: FC<TIconProps> = ({ width = 26, height = 26, color = 'white' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 26 26'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M13 0C20.1799 0 26 5.81981 26 12.9993C26 20.1789 20.1799 25.9987 13 25.9987C10.9252 26.0016 8.88008 25.5058 7.03691 24.5532L2.06311 25.9402C1.78561 26.0176 1.49252 26.0199 1.21385 25.9468C0.935186 25.8737 0.680971 25.7278 0.477253 25.5241C0.273536 25.3204 0.12764 25.0662 0.0545161 24.7875C-0.0186081 24.5089 -0.0163321 24.2158 0.0611108 23.9383L1.44951 18.9686C0.494468 17.124 -0.00268944 15.0766 1.0942e-05 12.9993C1.0942e-05 5.81981 5.82011 0 13 0ZM13 1.9499C10.0694 1.9499 7.25876 3.11404 5.18648 5.18621C3.1142 7.25838 1.95001 10.0689 1.95001 12.9993C1.95001 14.9102 2.43491 16.7471 3.34491 18.3772L3.53991 18.7282L2.09431 23.9071L7.27741 22.4616L7.62841 22.6566C9.10311 23.4764 10.746 23.9477 12.4311 24.0342C14.1161 24.1208 15.7987 23.8203 17.3496 23.1559C18.9005 22.4914 20.2787 21.4806 21.3784 20.201C22.4782 18.9214 23.2702 17.4069 23.6939 15.7738C24.1175 14.1406 24.1616 12.4321 23.8225 10.7793C23.4835 9.1265 22.7705 7.57327 21.7381 6.23873C20.7058 4.90419 19.3815 3.82378 17.8668 3.08036C16.3521 2.33693 14.6873 1.95023 13 1.9499ZM8.77501 14.2993H14.6224C14.8694 14.2994 15.1072 14.3932 15.2877 14.5618C15.4682 14.7305 15.578 14.9613 15.5948 15.2078C15.6117 15.4542 15.5343 15.6979 15.3784 15.8895C15.2226 16.0811 14.9997 16.2064 14.755 16.2401L14.6224 16.2492H8.77501C8.52798 16.2491 8.29018 16.1553 8.10968 15.9866C7.92917 15.818 7.81941 15.5871 7.80257 15.3407C7.78574 15.0942 7.86308 14.8506 8.01897 14.659C8.17486 14.4674 8.39768 14.342 8.64241 14.3084L8.77501 14.2993ZM8.77501 9.74951H17.2315C17.4784 9.74991 17.716 9.84398 17.8963 10.0127C18.0765 10.1815 18.186 10.4123 18.2027 10.6587C18.2194 10.905 18.1419 11.1485 17.986 11.34C17.8302 11.5315 17.6074 11.6567 17.3628 11.6903L17.2315 11.6994H8.77501C8.52798 11.6993 8.29018 11.6055 8.10968 11.4369C7.92917 11.2682 7.81941 11.0374 7.80257 10.7909C7.78574 10.5445 7.86308 10.3008 8.01897 10.1092C8.17486 9.91758 8.39768 9.79228 8.64241 9.75861L8.77501 9.74951Z'
        fill={color}
      />
    </svg>
  );
};

export const IconArrowStick: FC<TIconProps> = ({ width = 24, height = 24, color = '#0066B3' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M4.00016 11H16.2502L11.0002 5.75L11.6602 5L18.1602 11.5L11.6602 18L11.0002 17.25L16.2502 12H4.00016V11Z'
        fill={color}
        stroke={color}
        strokeWidth='0.4'
      />
    </svg>
  );
};

export const IconArrowStickLeft: FC<TIconProps> = ({
  width = 24,
  height = 24,
  color = '#0066B3',
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 17 13'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M16.0833 6.5H0.75M0.75 6.5L6.5 0.75M0.75 6.5L6.5 12.25'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconEmail: FC<TIconProps> = ({ color = 'black', className }) => {
  return (
    <svg
      className={className}
      width='22'
      height='22'
      viewBox='0 0 22 22'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M1.83594 5.5L8.17288 9.09056C10.5091 10.4143 11.4961 10.4143 13.8323 9.09056L20.1693 5.5'
        stroke={color}
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
      <path
        d='M1.85039 12.3514C1.91032 15.1614 1.94028 16.5665 2.97715 17.6073C4.01402 18.6481 5.45708 18.6843 8.3432 18.7569C10.122 18.8015 11.8832 18.8015 13.662 18.7569C16.5481 18.6843 17.9912 18.6481 19.0281 17.6073C20.0649 16.5665 20.0949 15.1614 20.1548 12.3513C20.1741 11.4478 20.1741 10.5496 20.1548 9.64606C20.0949 6.83599 20.0649 5.43095 19.0281 4.39014C17.9912 3.34933 16.5481 3.31307 13.662 3.24055C11.8832 3.19586 10.122 3.19586 8.34319 3.24055C5.45707 3.31306 4.01401 3.34931 2.97714 4.39012C1.94028 5.43094 1.91031 6.83597 1.85039 9.64604C1.83112 10.5496 1.83112 11.4478 1.85039 12.3514Z'
        stroke={color}
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconDocument: FC<TIconProps> = ({ color = 'black', className }) => {
  return (
    <svg
      className={className}
      width='20'
      height='20'
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M2.5 8.33463C2.5 5.19194 2.5 3.62059 3.47631 2.64428C4.45262 1.66797 6.02397 1.66797 9.16667 1.66797H10.8333C13.976 1.66797 15.5474 1.66797 16.5237 2.64428C17.5 3.62059 17.5 5.19194 17.5 8.33464V11.668C17.5 14.8107 17.5 16.382 16.5237 17.3583C15.5474 18.3346 13.976 18.3346 10.8333 18.3346H9.16667C6.02397 18.3346 4.45262 18.3346 3.47631 17.3583C2.5 16.382 2.5 14.8107 2.5 11.668V8.33463Z'
        stroke={color}
        strokeWidth='1.2'
      />
      <path d='M6.66797 10H13.3346' stroke={color} strokeWidth='1.2' strokeLinecap='round' />
      <path d='M6.66797 6.66797H13.3346' stroke={color} strokeWidth='1.2' strokeLinecap='round' />
      <path d='M6.66797 13.332H10.8346' stroke={color} strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
};

export const IconPdf: FC<TIconProps> = ({ color = '#0066B3', className }) => {
  return (
    <svg
      className={className}
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M21.508 8.5848H20.8912L20.9236 6.3168C20.9202 6.18417 20.869 6.05722 20.7796 5.9592L15.4804 0.1608C15.4376 0.112536 15.3854 0.0734188 15.327 0.0457894C15.2687 0.01816 15.2053 0.00258619 15.1408 0L4.05283 0C3.80423 0.00399127 3.56687 0.104281 3.39072 0.279759C3.21457 0.455236 3.11337 0.692212 3.10843 0.9408V8.5848H2.49043C2.14843 8.5848 1.81843 8.7264 1.57843 8.9784C1.33356 9.23452 1.19762 9.57566 1.19923 9.93V16.926C1.19923 17.6676 1.77763 18.27 2.49043 18.27H3.10843V23.058C3.11308 23.3072 3.21448 23.5448 3.39117 23.7206C3.56786 23.8964 3.80601 23.9966 4.05523 24H19.9888C20.4868 24 20.9248 23.5776 20.9248 23.0592V18.2712H21.5092C22.222 18.2712 22.8004 17.6676 22.8004 16.9248V9.9288C22.8004 9.5736 22.6648 9.2304 22.4224 8.9784C22.305 8.85442 22.1636 8.7556 22.0069 8.68794C21.8501 8.62028 21.6812 8.58519 21.5104 8.5848M4.73923 1.6536H13.0864V7.146C13.086 7.26967 13.1333 7.38874 13.2184 7.4784C13.2598 7.52184 13.3094 7.55647 13.3645 7.58019C13.4196 7.6039 13.4789 7.61622 13.5388 7.6164H19.2496V8.5848H4.73923V1.6536ZM4.73923 22.3464V18.27H19.2496V22.3464H4.73923ZM14.7484 1.824L15.2104 2.3448L18.3064 5.7684L18.478 5.976H15.3136C15.0736 5.976 14.9224 5.936 14.86 5.856C14.796 5.7776 14.7588 5.6524 14.7484 5.4804V1.824ZM3.59923 17.0784V9.8784H5.90083C6.77283 9.8784 7.34083 9.9144 7.60483 9.9864C8.01283 10.0944 8.35403 10.3296 8.62843 10.692C8.90283 11.0528 9.04003 11.52 9.04003 12.0936C9.04003 12.5352 8.96083 12.9072 8.80243 13.2096C8.64403 13.5096 8.44283 13.7456 8.19883 13.9176C7.9765 14.0807 7.7234 14.1971 7.45483 14.2596C7.11243 14.3284 6.61683 14.3628 5.96803 14.3628H5.03323V17.0784H3.59923ZM5.03323 11.0964V13.14H5.81803C6.38363 13.14 6.76163 13.1024 6.95203 13.0272C7.13604 12.957 7.29361 12.8312 7.40285 12.6673C7.5121 12.5035 7.56759 12.3097 7.56163 12.1128C7.57051 11.8757 7.48901 11.6441 7.33363 11.4648C7.18399 11.2954 6.9806 11.1827 6.75763 11.1456C6.58723 11.1136 6.24323 11.0976 5.72563 11.0976L5.03323 11.0964ZM9.88123 9.8784H12.502C13.0932 9.8784 13.544 9.9244 13.8544 10.0164C14.2704 10.1404 14.6272 10.3612 14.9248 10.6788C15.2216 10.9972 15.4476 11.386 15.6028 11.8452C15.7588 12.306 15.8364 12.8732 15.8356 13.5468C15.8356 14.1396 15.7628 14.6504 15.6172 15.0792C15.4388 15.6032 15.1852 16.0272 14.8564 16.3512C14.6084 16.5976 14.2724 16.7896 13.8484 16.9272C13.5324 17.028 13.1096 17.0784 12.58 17.0784H9.88123V9.8784ZM11.3152 11.0964V15.8652H12.3856C12.7864 15.8652 13.0756 15.8424 13.2532 15.7968C13.486 15.7376 13.6788 15.6376 13.8316 15.4968C13.986 15.356 14.1112 15.1244 14.2072 14.802C14.304 14.4796 14.3524 14.04 14.3524 13.4832C14.3524 12.9264 14.3044 12.4992 14.2084 12.2016C14.1312 11.9395 13.9911 11.7002 13.8004 11.5044C13.6153 11.3314 13.3854 11.2138 13.1368 11.1648C12.9368 11.1192 12.5448 11.0964 11.9608 11.0964H11.3152ZM16.7308 17.0784V9.8784H21.5992V11.0964H18.1648V12.8004H21.1288V14.0184H18.1648V17.0784H16.7308Z'
        fill={color}
      />
    </svg>
  );
};

export const IconDownload: FC<TIconProps> = ({ color = '#0066B3', className }) => {
  return (
    <svg
      className={className}
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M8 12L3 7L4.4 5.55L7 8.15V0H9V8.15L11.6 5.55L13 7L8 12ZM2 16C1.45 16 0.979333 15.8043 0.588 15.413C0.196666 15.0217 0.000666667 14.5507 0 14V11H2V14H14V11H16V14C16 14.55 15.8043 15.021 15.413 15.413C15.0217 15.805 14.5507 16.0007 14 16H2Z'
        fill={color}
      />
    </svg>
  );
};

export const IconClose: FC<TIconProps> = ({ color = 'black', className }) => {
  return (
    <svg
      className={className}
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M5.46983 5.46934C5.61045 5.32889 5.80108 5.25 5.99983 5.25C6.19858 5.25 6.3892 5.32889 6.52983 5.46934L18.5298 17.4693C18.6035 17.538 18.6626 17.6208 18.7036 17.7128C18.7446 17.8048 18.7666 17.9041 18.7684 18.0048C18.7702 18.1055 18.7517 18.2055 18.714 18.2989C18.6762 18.3923 18.6201 18.4772 18.5489 18.5484C18.4776 18.6196 18.3928 18.6757 18.2994 18.7135C18.206 18.7512 18.106 18.7697 18.0053 18.7679C17.9046 18.7662 17.8053 18.7441 17.7133 18.7031C17.6213 18.6621 17.5385 18.603 17.4698 18.5293L5.46983 6.52934C5.32938 6.38871 5.25049 6.19809 5.25049 5.99934C5.25049 5.80059 5.32938 5.60997 5.46983 5.46934Z'
        fill={color}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M18.5298 5.46934C18.6703 5.60997 18.7492 5.80059 18.7492 5.99934C18.7492 6.19809 18.6703 6.38871 18.5298 6.52934L6.52985 18.5293C6.38767 18.6618 6.19963 18.7339 6.00532 18.7305C5.81102 18.7271 5.62564 18.6484 5.48822 18.511C5.35081 18.3735 5.2721 18.1882 5.26867 17.9939C5.26524 17.7996 5.33737 17.6115 5.46985 17.4693L17.4698 5.46934C17.6105 5.32889 17.8011 5.25 17.9998 5.25C18.1986 5.25 18.3892 5.32889 18.5298 5.46934Z'
        fill={color}
      />
    </svg>
  );
};

export const IconError: FC<TIconProps> = ({ color = '#ED1515', className }) => {
  return (
    <svg
      className={className}
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M7.99967 5.33203V7.9987M7.99967 10.6654H8.00634M14.6663 7.9987C14.6663 11.6806 11.6816 14.6654 7.99967 14.6654C4.31778 14.6654 1.33301 11.6806 1.33301 7.9987C1.33301 4.3168 4.31778 1.33203 7.99967 1.33203C11.6816 1.33203 14.6663 4.3168 14.6663 7.9987Z'
        stroke={color}
        strokeWidth='1.33333'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconGraph: FC<TIconProps> = ({ width = 24, height = 24, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M3 3V18H21'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M7 16V10M11 16V6M15 16V12M19 16V8'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconMedal: FC<TIconProps> = ({ width = 24, height = 24, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 15L8 21H16L12 15Z'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle cx='12' cy='9' r='6' stroke={color} strokeWidth='2' />
      <path
        d='M12 3V6M12 12V15M3 9H6M18 9H21'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
      />
    </svg>
  );
};

export const IconSteps: FC<TIconProps> = ({ width = 24, height = 24, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M3 11H9V21H3V11Z'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M9 7H15V21H9V7Z'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M15 3H21V21H15V3Z'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconVolumeUp: FC<TIconProps> = ({ width = 20, height = 20, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M5 7H7L10 4V16L7 13H5L2 15V5H5Z'
        fill={color}
      />
      <path
        d='M13 8C13.5 8.5 14 9 14 10C14 11 13.5 11.5 13 12'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M15 6C16 7 17 8.5 17 10C17 11.5 16 13 15 14'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconVolumeOff: FC<TIconProps> = ({ width = 20, height = 20, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M5 7H7L10 4V16L7 13H5L2 15V5H5Z'
        fill={color}
      />
      <path
        d='M17 7L13 11M13 9L17 13'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconSettings: FC<TIconProps> = ({ width = 20, height = 20, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M10 12C11.1046 12 12 11.1046 12 10C12 8.89543 11.1046 8 10 8C8.89543 8 8 8.89543 8 10C8 11.1046 8.89543 12 10 12Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10 3V5M10 15V17M3.5 7.5L5 6M15 14L16.5 12.5M3.5 12.5L5 14M15 6L16.5 7.5'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M17 10C17 10.5523 16.5523 11 16 11C15.4477 11 15 10.5523 15 10C15 9.44772 15.4477 9 16 9C16.5523 9 17 9.44772 17 10Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5 10C5 10.5523 4.55228 11 4 11C3.44772 11 3 10.5523 3 10C3 9.44772 3.44772 9 4 9C4.55228 9 5 9.44772 5 10Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10 17C10.5523 17 11 16.5523 11 16C11 15.4477 10.5523 15 10 15C9.44772 15 9 15.4477 9 16C9 16.5523 9.44772 17 10 17Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10 5C10.5523 5 11 4.55228 11 4C11 3.44772 10.5523 3 10 3C9.44772 3 9 3.44772 9 4C9 4.55228 9.44772 5 10 5Z'
        stroke={color}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};

export const IconMinus: FC<TIconProps> = ({ width = 20, height = 20, color = '#000000' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M4 10H16'
        stroke={color}
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
};
