export type PhoneFieldVariant = 'default' | 'error'
export type PhoneFieldState = 'placeholder' | 'filled' | 'focused' | 'disabled'

export interface Country {
  code: string
  name: string
  dialCode: string
}

export interface PhoneFieldProps {
  variant?: PhoneFieldVariant
  label?: string
  placeholder?: string
  value?: string
  disabled?: boolean
  error?: boolean
  errorText?: string
  helperText?: string
  onChange?: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
  className?: string
}