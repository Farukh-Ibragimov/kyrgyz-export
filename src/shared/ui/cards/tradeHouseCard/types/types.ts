export interface TradeHouseCardProps {
  imageUrl: string;
  imageAlt?: string;
  title: string;
  down_description?: string;
  description: string;
  card_category?: string;
  onLearnMoreClick?: () => void;
  className?: string;
}
