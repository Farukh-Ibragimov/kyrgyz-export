export interface CustomCardProps {
  avatarUrl?: string;
  avatarAlt?: string;
  title: string;
  description: string;
  link?: string;
  className?: string;
  images?: Array<{ id: number; image: string }>;
  category?: string;
  date?: string;
}
