export interface AnalyticsCardProps {
    imageUrl: string
    imageAlt?: string
    date: string
    title: string
    description: string
    onDetailsClick?: () => void
    onClick?: () => void
    className?: string
}