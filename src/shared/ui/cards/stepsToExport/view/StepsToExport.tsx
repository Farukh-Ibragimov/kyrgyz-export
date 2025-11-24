import React, { useState } from 'react'
import { StepsToExportProps } from '../types/types'
import styles from './StepsToExport.module.scss'

export const StepsToExport: React.FC<StepsToExportProps> = ({
  stepNumber,
  title,
  onClick,
  className = '',
}) => {
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = () => {
    const newState = !isClicked
    setIsClicked(newState)
    onClick?.(newState)
  }

  return (
    <div
      className={`${styles.step} ${isClicked ? styles.clicked : ''} ${className}`}
      onClick={handleClick}
    >
      <div className={styles.circle}>
        <span className={styles.number}>{stepNumber}</span>
      </div>
      <h3 className={styles.title}>{title}</h3>
    </div>
  )
}
