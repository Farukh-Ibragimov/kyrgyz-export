export interface NewsEventCardProps {
  id: number;
  imageUrl: string;
  imageAlt?: string;
  date: string;
  title: string;
  description: string;
  sector: string;
  cardCategory?: string;
  onDetailsClick?: (e?: React.MouseEvent) => void;
  className?: string;
}
