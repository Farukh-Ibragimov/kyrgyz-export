import { FC, JSX, ReactNode } from 'react'
import classNames from 'classnames'
import styles from './Typography.module.scss'
import { TTypography, TVariants } from '../types/types'

export const Typography: FC<TTypography> = (props) => {
  const {
    onClick,
    variant,
    className,
    color,
    weight,
    truncate,
    TIsUpper,
    children,
  } = props

  const Tags: Record<TVariants, keyof JSX.IntrinsicElements> = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    section: 'section',
    textBlock: 'p',
    largeBody: 'p',
    btn: 'p',
    body: 'p',
    microBody: 'p',
    microBody2: 'p',
  }
  const TagName = Tags[variant]

  const classNamedGenerated = classNames(
    styles[variant],
    styles[color],
    weight && styles[weight],
    { [styles.TIsUpper]: TIsUpper },
    className,
  )

  const truncateString = (str: ReactNode, maxNumber: number): ReactNode => {
    if (typeof str === 'string') {
      return str.length <= maxNumber ? str : str.slice(0, maxNumber) + '...'
    }
    return str
  }

  return (
    <TagName
      onClick={onClick}
      className={classNamedGenerated}
    >
      {truncate ? truncateString(children, truncate) : children}
    </TagName>
  )
}
