import styles from './TextareaInput.module.scss';
import { TextareaProps, TextareaState, TextareaVariant } from '../types/types';
import React, { useEffect, useState } from 'react'; // ← добавил useEffect

export const TextareaInput: React.FC<TextareaProps> = ({
  variant = 'default',
  label = 'Описание',
  placeholder = '',
  value = '',
  disabled = false,
  error = false,
  errorText,
  helperText,
  onChange,
  onFocus,
  onBlur,
  className = '',
  rows = 4,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [textareaValue, setTextareaValue] = useState(value);

  useEffect(() => {
    setTextareaValue(value);
  }, [value]);

  const actualVariant: TextareaVariant = error ? 'error' : variant;

  const getTextareaState = (): TextareaState => {
    if (disabled) return 'disabled';
    if (isFocused) return 'focused';
    if (textareaValue) return 'filled';
    return 'placeholder';
  };

  const textareaState = getTextareaState();

  const textareaClass = `
    ${styles.textarea}
    ${styles[actualVariant]}
    ${styles[textareaState]}
    ${className}
  `.trim();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!disabled) {
      const newValue = e.target.value;
      setTextareaValue(newValue);
      onChange?.(newValue);
    }
  };

  const handleFocus = () => {
    if (!disabled) {
      setIsFocused(true);
      onFocus?.();
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  return (
    <div className={styles.textareaWrapper}>
      {label && <label className={styles.label}>{label}</label>}

      <textarea
        className={textareaClass}
        placeholder={placeholder}
        value={textareaValue}
        disabled={disabled}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        rows={rows}
      />

      <div className={styles.textWrapper}>
        {error && helperText && !disabled && (
          <span className={styles.helperText}>{helperText}</span>
        )}
        {error && errorText && !disabled && <span className={styles.errorText}>{errorText}</span>}
      </div>
    </div>
  );
};
