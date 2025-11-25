import React from 'react'
import { ButtonProps } from '../types/types'
import styles from './CustomButton.module.scss'

export const CustomButton: React.FC<ButtonProps> = ({
  color = 'blue',
  variant = 'primary',
  size = 'md',
  children,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
}) => {
  const buttonState = disabled || loading ? 'disabled' : 'default'

  const buttonClass = `
    ${styles.button}
    ${styles[color]}
    ${styles[variant]}
    ${styles[size]}
    ${styles[buttonState]}
    ${className}
  `.trim()

  const handleClick = () => {
    if (!disabled && !loading && onClick) {
      onClick()
    }
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}