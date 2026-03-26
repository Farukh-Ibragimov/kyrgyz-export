import {
  AcademyCoursesBlock,
  AcademyFiltersBlock,
  AcademyTabsBlock,
  ExportStepsPromo,
} from '@modules/academy-page-module';
import { AcademySectionsBlock } from '@modules/academy-page-module/academy-sections-block';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useExportAcademyBanner } from '@shared/hooks/useMainPageData';
import { FC } from 'react';

export const AcademyPage: FC = () => {
  const { data: academyBanner, isLoading, error } = useExportAcademyBanner();

  if (isLoading) {
    return <div>Loading academy...</div>;
  }

  if (error || !academyBanner) {
    return <div>Error loading academy</div>;
  }

  const heroData = {
    image: { src: academyBanner.image, alt: academyBanner.title },
    title: academyBanner.title,
    description: academyBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='academy-page'>
      <CustomHeroBlock data={heroData} />
      <ExportStepsPromo />
      <AcademyFiltersBlock />
      <AcademyTabsBlock />
      <AcademyCoursesBlock />
    </div>
  );
};
