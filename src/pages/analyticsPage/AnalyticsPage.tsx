import { AnalyticsCardsBlock, AnalyticsFiltersBlock, AnalyticsHero, AnalyticsTabsBlock } from '@modules/analytics-module'

export const AnalyticsPage = () => {
  return (
    <div className="analytics-page">
      <AnalyticsHero />
      <AnalyticsFiltersBlock />
      <AnalyticsTabsBlock />
      <AnalyticsCardsBlock />
    </div>
  )
}
