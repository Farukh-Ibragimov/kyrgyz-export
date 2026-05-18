import styles from './CustomButton.module.scss';
import { ButtonProps } from '../types/types';
import { useNavigate } from 'react-router-dom';

export const CustomButton: React.FC<ButtonProps> = ({
  color = 'blue',
  variant = 'primary',
  size = 'md',
  children,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  link,
  withArrows = true,
  title,
  'aria-label': ariaLabel,
}) => {
  const nav = useNavigate();

  const handleLink = () => {
    if (!link) return;
    nav(link);
  };

  const buttonClass = `
    ${styles.button}
    ${styles[color]}
    ${styles[variant]}
    ${styles[size]}
    ${variant !== 'circle' && withArrows ? styles.withArrows : ''}
    ${className}
  `.trim();

  const handleClick = () => {
    if (!disabled && !loading && onClick) {
      onClick();
    }
  };

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={link ? handleLink : handleClick}
      disabled={disabled || loading}
      title={title}
      aria-label={ariaLabel}
    >
      <span className={styles.buttonText}>{loading ? 'Loading...' : children}</span>
    </button>
  );
};
