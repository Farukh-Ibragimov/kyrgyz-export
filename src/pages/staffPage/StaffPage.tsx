import {
  DepartmentsBlock,
  ExportDevelopmentBlock,
  FinancialEconomicBlock,
  MarketingInternationalBlock,
} from '@modules/staff-module'

export const StaffPage = () => {
  return (
    <div className='staff-page'>
      <DepartmentsBlock />
      <ExportDevelopmentBlock />
      <FinancialEconomicBlock />
      <MarketingInternationalBlock />
    </div>
  )
}
