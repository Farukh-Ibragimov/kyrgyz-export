import React from 'react'

interface LoadingImageProps {
  size?: number
  className?: string
}

export const LoadingImage: React.FC<LoadingImageProps> = ({ size = 53, className = '' }) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="0 0 53 53"
      style={{
        animation: 'rotate 2s linear infinite',
      }}
    >
      <style>
        {`
          @keyframes rotate {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
      <path
        fill="rgba(0, 102, 179, 1)"
        d="M26.25 0a1.875 1.875 0 0 1 1.875 1.875v11.25a1.875 1.875 0 1 1-3.75 0V1.875A1.875 1.875 0 0 1 26.25 0m0 37.5a1.875 1.875 0 0 1 1.875 1.875v11.25a1.875 1.875 0 1 1-3.75 0v-11.25A1.875 1.875 0 0 1 26.25 37.5M52.5 26.25a1.875 1.875 0 0 1-1.875 1.875h-11.25a1.875 1.875 0 1 1 0-3.75h11.25A1.875 1.875 0 0 1 52.5 26.25m-37.5 0a1.875 1.875 0 0 1-1.875 1.875H1.875a1.875 1.875 0 1 1 0-3.75h11.25A1.875 1.875 0 0 1 15 26.25M7.688 7.688a1.875 1.875 0 0 1 2.65 0l7.962 7.957a1.876 1.876 0 0 1-2.651 2.651L7.688 10.34a1.875 1.875 0 0 1 0-2.652m26.516 26.516a1.875 1.875 0 0 1 2.651 0l7.958 7.957a1.875 1.875 0 0 1-2.652 2.651l-7.957-7.957a1.875 1.875 0 0 1 0-2.651M44.813 7.69a1.875 1.875 0 0 1 0 2.648L36.855 18.3a1.876 1.876 0 0 1-2.651-2.651L42.16 7.69a1.875 1.875 0 0 1 2.651 0M18.296 34.204a1.875 1.875 0 0 1 0 2.651l-7.957 7.958a1.875 1.875 0 0 1-2.652-2.652l7.958-7.957a1.875 1.875 0 0 1 2.651 0"
      />
    </svg>
  )
}
