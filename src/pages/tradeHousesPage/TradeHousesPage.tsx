import { RepresentativeOffices, TradeHousesBlock, TradeHousesHero } from '@modules/trade-houses-page-module'
import { FC } from 'react'

export const TradeHousesPage: FC = () => {
  return (
    <div className="trade-houses-page">
      <TradeHousesHero />
      <TradeHousesBlock />
      <RepresentativeOffices />
    </div>
  )
}