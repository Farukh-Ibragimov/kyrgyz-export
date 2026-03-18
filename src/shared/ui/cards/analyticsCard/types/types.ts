export interface AnalyticsCardProps {
    imageUrl: string
    imageAlt?: string
    date: string
    title: string
    description: string
    onDetailsClick?: () => void
    className?: string
}