export interface NewsEventCardProps {
  imageUrl: string
  imageAlt?: string
  date: string
  title: string
  description: string
  sector: string
  onDetailsClick?: () => void
  className?: string
}