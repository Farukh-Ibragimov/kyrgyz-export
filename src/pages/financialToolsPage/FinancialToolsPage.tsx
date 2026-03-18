import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ToolsAndNewsBlock } from '@modules/financial-tools-module';
import { FilesBlock } from '@modules/financial-tools-module/FilesBlock/FilesBlock';
import { DataHeroBlock } from '@shared/constants/consts';

export const FinancialToolsPage = () => {
  return (
    <div className='financial-tools-page'>
      <CustomHeroBlock data={DataHeroBlock.financialTools} />
      <ToolsAndNewsBlock />
      <FilesBlock />
    </div>
  );
};
