export interface StructureCardProps {
  name: string
  position: string
  email: string
  onEmailClick?: (email: string) => void
  className?: string
}