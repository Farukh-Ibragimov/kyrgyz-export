import {
  AcademyCoursesBlock,
  AcademyFiltersBlock,
  AcademyTabsBlock,
  ExportStepsPromo,
} from '@modules/academy-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useExportAcademyBanner, useExportAcademyFilters, useExportAcademyFiltered } from '@hooks/useExportAcademy';
import { FC, useState } from 'react';

export const AcademyPage: FC = () => {
  const { data: academyBanner, isLoading, error } = useExportAcademyBanner();
  const { data: academyFilters } = useExportAcademyFilters();
  const [activeFilters, setActiveFilters] = useState<Record<string, string> | null>(null);
  
  const { data: filteredAcademyData, isLoading: isFilteredLoading } = useExportAcademyFiltered(activeFilters);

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

  const handleFiltersApply = (filters: Record<string, string>) => {
    setActiveFilters(Object.keys(filters).length > 0 ? filters : null);
  };

  return (
    <div className='academy-page'>
      <CustomHeroBlock data={heroData} />
      <ExportStepsPromo />
      <AcademyFiltersBlock onApply={handleFiltersApply} />
      <AcademyTabsBlock categoriesData={academyFilters} onApply={handleFiltersApply} />
      <AcademyCoursesBlock 
        filteredData={(activeFilters && filteredAcademyData) ? filteredAcademyData : null}
        isLoading={isFilteredLoading}
      />
    </div>
  );
};
