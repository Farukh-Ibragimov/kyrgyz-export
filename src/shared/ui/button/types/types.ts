export interface ButtonProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
    onСlick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    className?: string;
}