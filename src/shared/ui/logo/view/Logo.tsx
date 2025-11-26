import { FC } from 'react'
import LogoHeader from '@shared/assets/images/LogoHeader.svg'
import { Link } from 'react-router-dom'
import { ILogoProps } from '../types/types'
import styles from './Logo.module.scss'

export const Logo: FC<ILogoProps> = ({type}) => {
  return (
    <Link
      to='/'
      className={styles.a}
    >
      <img 
        src={LogoHeader}
        alt='Almaz Sports Club Logo'
        className={type === 'header' ? styles.header : styles.footer}
      />
    </Link>
  )
}
