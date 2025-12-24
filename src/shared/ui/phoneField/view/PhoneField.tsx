import React, { useEffect, useRef, useState } from 'react'
import ErrorIcon from '../../../assets/icons/IconErrorInput.svg'
import { Country, PhoneFieldProps, PhoneFieldState, PhoneFieldVariant } from '../types/types'
import styles from './PhoneField.module.scss'

const defaultCountries: Country[] = [
  { code: 'KG', name: 'Kyrgyzstan', dialCode: '+996' },
  { code: 'RU', name: 'Russia', dialCode: '+7' },
  { code: 'KZ', name: 'Kazakhstan', dialCode: '+7' },
  { code: 'US', name: 'United States', dialCode: '+1' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44' },
  { code: 'DE', name: 'Germany', dialCode: '+49' },
  { code: 'FR', name: 'France', dialCode: '+33' },
  { code: 'CN', name: 'China', dialCode: '+86' },
  { code: 'JP', name: 'Japan', dialCode: '+81' },
  { code: 'KR', name: 'South Korea', dialCode: '+82' },
  { code: 'TR', name: 'Turkey', dialCode: '+90' },
  { code: 'UZ', name: 'Uzbekistan', dialCode: '+998' },
]

export const PhoneField: React.FC<PhoneFieldProps> = ({
  variant = 'default',
  label = 'Номер телефона',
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
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [phoneValue, setPhoneValue] = useState(value)
  const [selectedCountry, setSelectedCountry] = useState<Country>(defaultCountries[0])
  const [isCountryOpen, setIsCountryOpen] = useState(false)
  const countryRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setPhoneValue(value)
  }, [value])

  const actualVariant: PhoneFieldVariant = error ? 'error' : variant

  const getPhoneFieldState = (): PhoneFieldState => {
    if (disabled) return 'disabled'
    if (isFocused) return 'focused'
    if (phoneValue) return 'filled'
    return 'placeholder'
  }

  const phoneFieldState = getPhoneFieldState()

  const phoneFieldClass = `
    ${styles.phoneField}
    ${styles[actualVariant]}
    ${styles[phoneFieldState]}
    ${className}
  `.trim()

  useEffect(() => {
    if (phoneValue.startsWith('+')) {
      const dialCode = phoneValue.split(' ')[0]
      const country = defaultCountries.find((c) => c.dialCode === dialCode)
      if (country) {
        setSelectedCountry(country)
      }
    }
  }, [phoneValue])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryRef.current && !countryRef.current.contains(event.target as Node)) {
        setIsCountryOpen(false)
      }
    }

    if (isCountryOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isCountryOpen])

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      const newValue = e.target.value
      setPhoneValue(newValue)
      onChange?.(newValue)
    }
  }

  const handleCountrySelect = (country: Country) => {
    if (disabled) return

    setSelectedCountry(country)
    setIsCountryOpen(false)

    if (phoneValue) {
      const numberWithoutCode = phoneValue.replace(/^\+\d+\s?/, '')
      const newValue = `${country.dialCode} ${numberWithoutCode}`
      setPhoneValue(newValue)
      onChange?.(newValue)
    } else {
      setPhoneValue(country.dialCode + ' ')
      onChange?.(country.dialCode + ' ')
    }

    setTimeout(() => {
      inputRef.current?.focus()
    }, 0)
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

  const handleCountryToggle = () => {
    if (!disabled) {
      setIsCountryOpen(!isCountryOpen)
    }
  }

  return (
    <div className={styles.phoneFieldWrapper}>
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.phoneFieldContainer}>
        <div className={phoneFieldClass}>
          <div
            className={styles.countrySelector}
            ref={countryRef}
            onClick={handleCountryToggle}
          >
            <span className={styles.countryCode}>{selectedCountry.code}</span>
            <span className={styles.arrow}>▼</span>

            {/* Dropdown стран */}
            {isCountryOpen && (
              <div className={styles.countryDropdown}>
                {defaultCountries.map((country) => (
                  <div
                    key={country.code}
                    className={styles.countryOption}
                    onClick={() => handleCountrySelect(country)}
                  >
                    <span className={styles.countryCodeOption}>{country.code}</span>
                    <span className={styles.countryName}>{country.name}</span>
                    <span className={styles.countryDialCode}>{country.dialCode}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <input
            ref={inputRef}
            type='tel'
            className={styles.phoneInput}
            placeholder={placeholder}
            value={phoneValue}
            disabled={disabled}
            onChange={handlePhoneChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>

        {error && !disabled && <img
          src={ErrorIcon}
          alt='Error'
          className={styles.errorIcon}
                               />}
      </div>

      <div className={styles.textWrapper}>
        {helperText && (
          <span className={`${styles.helperText} ${error ? styles.helperTextWithError : ''}`}>
            {helperText}
          </span>
        )}

        {error && errorText && !disabled && <span className={styles.errorText}>{errorText}</span>}
      </div>
    </div>
  )
}
