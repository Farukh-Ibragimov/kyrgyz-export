export interface CustomCardProps {
  avatarUrl: string
  avatarAlt?: string
  title: string
  description: string
  onDetailsClick?: () => void
  className?: string
}
