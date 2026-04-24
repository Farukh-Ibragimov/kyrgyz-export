export interface EventCardProps {
  imageUrl: string
  imageAlt?: string
  date: string
  title: string
  duration: string
  location: string
  card_category: string
  organizer: string
  description: string
  sector: string
  onDetailsClick?: () => void
  className?: string
}