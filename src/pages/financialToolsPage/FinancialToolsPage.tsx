import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ToolsAndNewsBlock } from '@modules/financial-tools-module';
import { FilesBlock } from '@modules/financial-tools-module/FilesBlock/FilesBlock';
import { useFinanceBanner } from '@shared/hooks/useMainPageData';

export const FinancialToolsPage = () => {
  const { data: bannerData, isLoading } = useFinanceBanner();

  if (isLoading) {
    return <div>loading banner...</div>;
  }

  return (
    <div className='financial-tools-page'>
      <CustomHeroBlock data={bannerData} />
      <ToolsAndNewsBlock />
      <FilesBlock />
    </div>
  );
};
