import React, { useState } from 'react' // ← ДОБАВИЛИ useState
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
  // ДОБАВИЛИ состояние hover
  const [isHovered, setIsHovered] = useState(false)

  // Определяем какая иконка показывать
  const medalIcon = icon || (isHovered || variant === 'variant2' ? MedalWhiteIcon : MedalOrangeIcon)

  // ДОБАВИЛИ обработчики hover
  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  // Определяем какой класс использовать
  const cardVariant = isHovered ? 'variant2' : variant

  return (
    <div 
      className={`${styles.card} ${styles[cardVariant]} ${className}`}
      onMouseEnter={handleMouseEnter} // ← ДОБАВИЛИ
      onMouseLeave={handleMouseLeave}  // ← ДОБАВИЛИ
    >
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