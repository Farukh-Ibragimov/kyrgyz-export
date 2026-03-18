import { TradeHouseCardProps } from '@shared/ui/cards/tradeHouseCard/types/types';

export interface IHelpExportersListProps {
  tradeHouses: (TradeHouseCardProps & { id: string | number })[];
}
