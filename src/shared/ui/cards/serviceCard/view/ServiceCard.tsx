import React from 'react'
import ArrowRightOrangeIcon from '../../../../assets/icons/arrow-right-orange.svg'
import MedalOrangeIcon from '../../../../assets/icons/medal-orange.svg'
import MedalWhiteIcon from '../../../../assets/icons/medal-white.svg'
import { ServiceCardProps } from '../types/types'
import styles from './ServiceCard.module.scss'

export const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  variant = 'default',
  onButtonClick,
  className = '',
  icon
}) => {
  const medalIcon = icon || (variant === 'variant2' ? MedalWhiteIcon : MedalOrangeIcon)

  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`}>
      <img
        src={medalIcon}
        alt='Service'
        className={styles.medal}
      />

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description}>{description}</div>
      </div>

      <button
        className={styles.circleButton}
        onClick={onButtonClick}
      >
        <img
          src={ArrowRightOrangeIcon}
          alt='Arrow'
          className={styles.arrow}
        />
      </button>
    </div>
  )
}
