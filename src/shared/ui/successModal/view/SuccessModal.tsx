import React, { useEffect, useRef } from 'react'
import CancelIcon from '../../../../shared/assets/icons/bitcoin-icons_cross-filled.svg' 
import PrimeCheckCircleIcon from '../../../../shared/assets/icons/prime_check-circle.svg'
import { SuccessModalProps } from '../types/types'
import styles from './SuccessModal.module.scss'

export const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, className = '' }) => {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className={styles.overlay}>
      <div
        ref={modalRef}
        className={`${styles.modal} ${className}`}
      >
        <button
          className={styles.closeIcon}
          onClick={onClose}
        >
          <img
            src={CancelIcon}
            alt='Close'
            className={styles.closeIconImage}
          />
        </button>

        <div className={styles.logo}>
          <img
            src={PrimeCheckCircleIcon}
            alt='Success'
            className={styles.icon}
          />
        </div>

        <div className={styles.textContainer}>
          <h2 className={styles.title}>Спасибо! Ваша заявка отправлена.</h2>
          <p className={styles.subtitle}>Наш оператор свяжется с Вами в ближайшее время</p>
        </div>

        <button
          className={styles.closeButton}
          onClick={onClose}
        >
          <span className={styles.buttonText}>Закрыть</span>
        </button>
      </div>
    </div>
  )
}