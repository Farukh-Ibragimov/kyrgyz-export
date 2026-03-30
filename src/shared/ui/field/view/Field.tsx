import styles from './Field.module.scss';
import { FieldProps, FieldState } from '../types/types';
import React, { useState } from 'react';

export const Field: React.FC<FieldProps> = ({
  label,
  checked,
  defaultChecked = false,
  onChange,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isControlled = checked !== undefined;
  const actualChecked = isControlled ? checked : internalChecked;

  const getFieldState = (): FieldState => {
    if (isHovered) return 'hover';
    return 'default';
  };

  const fieldState = getFieldState();

  const fieldClass = `
    ${styles.field}
    ${styles[fieldState]}
    ${className}
  `.trim();

  const handleChange = () => {
    const newChecked = !actualChecked;

    if (!isControlled) {
      setInternalChecked(newChecked);
    }

    onChange?.(newChecked);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div
      className={fieldClass}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleChange}
    >
      <div className={styles.checkboxWrapper}>
        <input
          type='checkbox'
          checked={actualChecked}
          onChange={handleChange}
          className={styles.checkbox}
        />
        <span className={styles.checkmark}></span>
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
};
