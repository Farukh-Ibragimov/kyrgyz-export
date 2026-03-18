export type FieldState = 'default' | 'hover'

export interface FieldProps {
  label: string
  checked?: boolean
  defaultChecked?: boolean 
  onChange?: (checked: boolean) => void
  className?: string
}
