export interface TradeHouseCardProps {
  imageUrl: {
    id: number;
    image: string;
  }[];
  imageAlt?: string;
  title: string;
  description: string;
  onLearnMoreClick?: () => void;
  className?: string;
}
