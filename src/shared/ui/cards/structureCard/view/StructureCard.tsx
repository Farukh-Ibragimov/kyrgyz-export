import React from 'react'
import EmailIcon from '../../../../assets/icons/mail-01.svg'
import { StructureCardProps } from '../types/types'
import styles from './StructureCard.module.scss'

export const StructureCard: React.FC<StructureCardProps> = ({
  name,
  position,
  email,
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <h3 className={styles.name}>{name}</h3>
      <div className={styles.position}>{position}</div>

      <div className={styles.emailContainer}>
        <img
          src={EmailIcon}
          alt='Email'
          className={styles.emailIcon}
        />
        <a className={styles.email}>{email}</a>
      </div>
    </div>
  )
}
