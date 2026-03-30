import { TradeHouseCardProps } from '@shared/ui/cards/tradeHouseCard/types/types';

export interface IHelpExportersListProps {
  tradeHouses: (TradeHouseCardProps & { id: string | number })[];
  downDescription?: string;
}

export interface IAssistanceBanner {
  down_description?: string;
}

export interface IAssistanceCards {
  results?: any[];
}

export interface IAssistanceProps {
  assistanceBanner: IAssistanceBanner;
  assistanceCards: IAssistanceCards;
}

export interface IAssistanceComponentProps {
  tradeHouses: (TradeHouseCardProps & { id: string | number })[];
  downDescription?: string;
}
