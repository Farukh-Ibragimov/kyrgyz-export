import { ReactNode } from 'react';

export type TVariants =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'section'
  | 'textBlock'
  | 'largeBody'
  | 'btn'
  | 'body'
  | 'microBody'
  | 'microBody2'
  | 'error';
export type TColors =
  | 'black'
  | 'white'
  | 'text'
  | 'text2'
  | 'primary'
  | 'secondary'
  | 'dark'
  | 'description-grey';
export type TWeights = 'regular' | 'medium' | 'semiBold' | 'bold';

export type TTypography = {
  onClick?: () => void;
  variant: TVariants;
  className?: string;
  color?: TColors;
  weight?: TWeights;
  truncate?: number;
  TIsUpper?: boolean;
  children: ReactNode;
};
