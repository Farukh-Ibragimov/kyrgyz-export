import React, { useEffect, useState } from 'react' 
import ErrorIconInput from '../../../assets/icons/IconErrorInput.svg'
import { InputProps, InputState, InputVariant } from '../types/types'
import styles from './Input.module.scss'

export const Input: React.FC<InputProps> = ({
  variant = 'default',
  label,
  placeholder = '',
  defaultValue = '',
  value, 
  disabled = false,
  error = false,
  errorText,
  helperText,
  onChange,
  onFocus,
  onBlur,
  className = '',
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [inputValue, setInputValue] = useState(value || defaultValue) 

  useEffect(() => {
    if (value !== undefined) {
      setInputValue(value)
    }
  }, [value])

  const actualVariant: InputVariant = error ? 'error' : variant

  const getInputState = (): InputState => {
    if (disabled) return 'disabled'
    if (isFocused) return 'focused'
    if (inputValue) return 'filled'
    return 'placeholder'
  }

  const inputState = getInputState()

  const inputClass = `
    ${styles.input}
    ${styles[actualVariant]}
    ${styles[inputState]}
    ${className}
  `.trim()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      const newValue = e.target.value
      setInputValue(newValue)
      onChange?.(newValue)
    }
  }

  const handleFocus = () => {
    if (!disabled) {
      setIsFocused(true)
      onFocus?.()
    }
  }

  const handleBlur = () => {
    setIsFocused(false)
    onBlur?.()
  }

  return (
    <div className={styles.inputWrapper}>
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.inputContainer}>
        <input
          type='text'
          className={inputClass}
          placeholder={placeholder}
          value={inputValue} 
          disabled={disabled}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />

        {error && <img
          src={ErrorIconInput}
          alt='Error'
          className={styles.errorIcon}
                  />}
      </div>

      <div className={styles.textWrapper}>
        {!error && helperText && <span className={styles.helperText}>{helperText}</span>}
        {error && helperText && <span className={styles.helperText}>{helperText}</span>}
        {error && errorText && <span className={styles.errorText}>{errorText}</span>}
      </div>
    </div>
  )
}
