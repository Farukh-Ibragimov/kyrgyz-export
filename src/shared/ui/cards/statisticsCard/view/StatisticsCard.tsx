import React from 'react'
import { StatisticsCardProps } from '../types/types'
import styles from './StatisticsCard.module.scss'

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  number,
  title,
  description,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.content}>
        <div className={styles.number}>{number}</div>

        <h3 className={styles.title}>{title}</h3>

        <div className={styles.description}>{description}</div>
      </div>
    </div>
  )
}
