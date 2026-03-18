import {
  AnalyticsCardsBlock,
  AnalyticsFiltersBlock,
  AnalyticsTabsBlock,
} from '@modules/analytics-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { DataHeroBlock } from '@shared/constants/consts';

export const AnalyticsPage = () => {
  return (
    <div className='analytics-page'>
      <CustomHeroBlock data={DataHeroBlock.analytics} />
      <AnalyticsFiltersBlock />
      <AnalyticsTabsBlock />
      <AnalyticsCardsBlock />
    </div>
  );
};
