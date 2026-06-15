import {
  AcademyCoursesBlock,
  AcademyFiltersBlock,
  AcademyTabsBlock,
  ExportStepsPromo,
} from '@modules/academy-page-module';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { LoadingBlock } from '@modules/loading-module';
import {
  useExportAcademy,
  useExportAcademyBanner,
  useExportAcademyFilters,
} from '@hooks/useExportAcademy';
import { FC, useMemo, useState } from 'react';

const FIELD_MAP: Record<string, string> = {
  products: 'products',
  countries: 'country',
  years: 'year',
};

export const AcademyPage: FC = () => {
  const { data: academyBanner, isLoading, error } = useExportAcademyBanner();
  const { data: academyFilters } = useExportAcademyFilters();
  const { data: academyData } = useExportAcademy();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [appliedFilters, setAppliedFilters] = useState<Record<string, string[]>>({});

  const filteredData = useMemo(() => {
    if (!academyData?.results) return null;

    const activeKeys = Object.keys(appliedFilters).filter(
      (k) => (appliedFilters[k] || []).length > 0,
    );
    if (activeKeys.length === 0) return null;

    const results = academyData.results.filter((item: any) => {
      return activeKeys.every((key) => {
        const values = appliedFilters[key];
        const field = FIELD_MAP[key] || key;
        const itemValue = item[field];
        if (itemValue === undefined || itemValue === null) return false;
        return values.some((v) => String(itemValue).toLowerCase() === String(v).toLowerCase());
      });
    });

    return { ...academyData, results, count: results.length };
  }, [academyData, appliedFilters]);

  if (isLoading) return <LoadingBlock />;
  if (error || !academyBanner) return <div>Error loading academy</div>;

  const heroData = {
    id: academyBanner.id,
    image: { src: academyBanner.image, alt: academyBanner.title },
    title: academyBanner.title,
    description: academyBanner.description.replace(/<[^>]*>/g, ''),
  };

  const handleCategorySelect = (categoryKey: string | null) => setSelectedCategory(categoryKey);
  const handleApply = (next: Record<string, string[]>): void => setAppliedFilters(next);
  const handleReset = (): void => {
    setSelected({});
    setAppliedFilters({});
  };

  const hasApplied = Object.values(appliedFilters).some((v) => v && v.length > 0);

  return (
    <div className='academy-page'>
      <CustomHeroBlock data={heroData} />
      <ExportStepsPromo />
      <AcademyFiltersBlock
        selected={selected}
        onSelectedChange={setSelected}
        onApply={handleApply}
        onReset={handleReset}
      />
      <AcademyTabsBlock
        categoriesData={academyFilters}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
        selected={selected}
        onSelectedChange={setSelected}
        onApply={handleApply}
        onReset={handleReset}
      />
      <AcademyCoursesBlock
        selectedCategory={selectedCategory}
        filteredData={hasApplied ? filteredData : null}
        isLoading={false}
      />
    </div>
  );
};