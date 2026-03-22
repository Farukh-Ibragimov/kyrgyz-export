import styles from './MultiContainer.module.scss';
import { IMultiContainerProps } from '../types/types';
import { FC, PropsWithChildren } from 'react';
import classNames from 'classnames';

export const MultiContainer: FC<PropsWithChildren<IMultiContainerProps>> = ({
  className,
  children,
}) => {
  return <div className={classNames(styles.container, className)}>{children}</div>;
};
