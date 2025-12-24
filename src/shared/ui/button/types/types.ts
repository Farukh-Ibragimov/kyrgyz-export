export type ButtonColor = 'blue' | 'orange';
export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'circle'
export type ButtonState = 'default' | 'hover' | 'active' | 'disabled'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps{
    color?: ButtonColor;
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: React.ReactNode;
    disabled?: boolean;
    loading?: boolean;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset'
    className?: string;
}