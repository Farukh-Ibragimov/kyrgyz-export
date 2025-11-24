export type TextareaVariant = 'default' | 'error'
export type TextareaState = 'placeholder' | 'filled' | 'focused' | 'disabled'

export interface TextareaProps {
  variant?: TextareaVariant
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
  rows?: number
}
