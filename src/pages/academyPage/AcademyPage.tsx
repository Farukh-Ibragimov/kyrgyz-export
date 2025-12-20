import { AcademyCoursesBlock, AcademyFiltersBlock, AcademyHero, AcademyTabsBlock, ExportStepsPromo } from '@modules/academy-page-module'

export const AcademyPage = () => {
  return (
    <div className="academy-page">
      <AcademyHero />
      <ExportStepsPromo />
      <AcademyFiltersBlock />
      <AcademyTabsBlock />
      <AcademyCoursesBlock />
    </div>
  )
}
