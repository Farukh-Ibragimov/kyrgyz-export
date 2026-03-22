export type SearchVariant = 'default' | 'variant2'

export interface SearchProps {
  variant?: SearchVariant
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  className?: string
}