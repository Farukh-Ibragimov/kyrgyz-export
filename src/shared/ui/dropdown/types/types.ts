export type DropdownState = 'default' | 'hover' | 'open'
export interface DropdownOption{
    label: string
    value: string
}
export interface DropdownProps {
    options: DropdownOption[]
    value?: string
    placeholder?: string
    defaultValue?: string
    onChange?: (value: string) => void
    className?: string
}