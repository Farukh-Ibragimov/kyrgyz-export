import { FC, PropsWithChildren } from 'react'
import classNames from 'classnames'
import { IMultiContainerProps } from '../types/types'
import styles from './MultiContainer.module.scss'

export const MultiContainer: FC<PropsWithChildren<IMultiContainerProps>> = ({
  className,
  children,
}) => {
  return (
    <div className={classNames(styles.container, className)}>{children}</div>
  )
}