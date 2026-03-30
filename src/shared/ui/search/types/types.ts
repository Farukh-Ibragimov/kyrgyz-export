export type SearchVariant = 'default' | 'variant2'

export interface SearchProps {
  variant?: SearchVariant
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSearch?: (value: string) => void
  onRealSearch?: (value: string) => void
  searchResults?: any[]
  isLoading?: boolean
  className?: string
}