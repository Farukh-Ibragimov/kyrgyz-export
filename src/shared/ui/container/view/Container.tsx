import styles from './Container.module.scss';
import { ContainerProps } from '../types/types';
import classNames from 'classnames';
import { FC } from 'react';

export const Container: FC<ContainerProps> = ({ children, className }) => {
  return <div className={classNames(styles.container, className)}>{children}</div>;
};
