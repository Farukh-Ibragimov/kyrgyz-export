import { FC } from 'react';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ToolsAndNewsBlock } from '@modules/financial-tools-module';
import { FilesBlock } from '@modules/financial-tools-module/FilesBlock/FilesBlock';
import { useFinanceBanner } from '@hooks/useFinance';
import { LoadingBlock } from '@modules/loading-module';

export const FinancialToolsPage: FC = () => {
  const { data: bannerData, isLoading, error } = useFinanceBanner();

  if (isLoading) {
    return <LoadingBlock />;
  }

  if (error || !bannerData) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: bannerData.id,
    image: { src: bannerData.image, alt: bannerData.title },
    title: bannerData.title,
    description: bannerData.description.replace(/<[^>]*>/g, ''),
  };

  return (
    <div className='financial-tools-page'>
      <CustomHeroBlock data={heroData} />
      <ToolsAndNewsBlock />
      <FilesBlock />
    </div>
  );
};
