export interface TradeHouseCardProps {
  imageUrl: string;
  imageAlt?: string;
  title: string;
  down_description?: string;
  description: string;
  onLearnMoreClick?: () => void;
  className?: string;
}
