import { FinancialHeroBlock, ToolsAndNewsBlock } from '@modules/financial-tools-module'

export const FinancialToolsPage = () => {
  return (
    <div className='financial-tools-page'>
      <FinancialHeroBlock />
      <ToolsAndNewsBlock />
    </div>
  )
}
