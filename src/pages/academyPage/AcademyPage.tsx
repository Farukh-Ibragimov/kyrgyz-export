import {
  AcademyCoursesBlock,
  AcademyFiltersBlock,
  AcademyTabsBlock,
  ExportStepsPromo,
} from '@modules/academy-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { DataHeroBlock } from '@shared/constants/consts';

export const AcademyPage = () => {
  return (
    <div className='academy-page'>
      <CustomHeroBlock data={DataHeroBlock.academy} />
      <ExportStepsPromo />
      <AcademyFiltersBlock />
      <AcademyTabsBlock />
      <AcademyCoursesBlock />
    </div>
  );
};
