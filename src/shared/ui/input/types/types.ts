export type InputVariant = 'default' | 'error'
export type InputState = 'placeholder' | 'filled' | 'focused' | 'disabled'

export interface InputProps {
  variant?: InputVariant
  label?: string
  placeholder?: string
  defaultValue?: string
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