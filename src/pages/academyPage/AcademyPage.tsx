import {
  AcademyCoursesBlock,
  AcademyFiltersBlock,
  AcademyTabsBlock,
  ExportStepsPromo,
} from '@modules/academy-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useExportAcademyBanner, useExportAcademyFilters } from '@hooks/useExportAcademy';
import { FC } from 'react';

export const AcademyPage: FC = () => {
  const { data: academyBanner, isLoading, error } = useExportAcademyBanner();
  const { data: academyFilters } = useExportAcademyFilters();

  if (isLoading) {
    return <div>Loading academy...</div>;
  }

  if (error || !academyBanner) {
    return <div>Error loa ding academy</div>;
  }

  const heroData = {
    id: academyBanner.id,
    image: { src: academyBanner.image, alt: academyBanner.title },
    title: academyBanner.title,
    description: academyBanner.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='academy-page'>
      <CustomHeroBlock data={heroData} />
      <ExportStepsPromo />
      <AcademyFiltersBlock />
      <AcademyTabsBlock categoriesData={academyFilters} />
      <AcademyCoursesBlock />
    </div>
  );
};
