import { CustomHeroBlock } from '@modules/custom-hero-block';
import { YearEventsBlock } from '@modules/export-caravan-module';
import { DataHeroBlock } from '@shared/constants/consts';

export const ExportCaravanPage = () => {
  return (
    <div className='export-caravan-page'>
      <CustomHeroBlock data={DataHeroBlock.exportCaravan} />
      <YearEventsBlock />
    </div>
  );
};
