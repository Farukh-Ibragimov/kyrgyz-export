export interface CaravanCardProps {
    imageUrl: string
    imageAlt?: string
    title: string
    description: string
    date: string
    onDetailsClick?: () => void
    className?: string
}