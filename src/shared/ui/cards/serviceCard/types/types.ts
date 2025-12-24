export type ServiceCardVariant = 'default' | 'variant2'

export interface ServiceCardProps {
  title: string
  description: string
  variant?: ServiceCardVariant
  onButtonClick?: () => void
  className?: string
  icon?: string
}