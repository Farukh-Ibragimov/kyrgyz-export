import { To } from 'react-router-dom';

export type ButtonColor = 'blue' | 'orange' | 'grey';
export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'circle' | 'circleOutlined';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  color?: ButtonColor;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  link?: To;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  withArrows?: boolean;
  title?: string;
  'aria-label'?: string;
}
