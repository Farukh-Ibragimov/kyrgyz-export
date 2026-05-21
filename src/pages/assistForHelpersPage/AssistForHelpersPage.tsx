import { FC } from 'react';
import { Assistance } from '@modules/assistance-for-exporters/view/Assistance';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { useAssistanceExportersBanner, useAssistanceExporters } from '@hooks/useAssistanceExporters';
import { LoadingBlock } from '@modules/loading-module';

export const AssistForHelpersPage: FC = () => {
  const { data: assistanceBanner, isLoading: isBannerLoading } = useAssistanceExportersBanner();
  const { data: assistanceCards, isLoading: isCardsLoading } = useAssistanceExporters();

  if (isBannerLoading || isCardsLoading) {
    return <LoadingBlock />;
  }

  if (!assistanceBanner) {
    return <div>Error loading data</div>;
  }

  const heroData = {
    id: assistanceBanner.id,
    image: { src: assistanceBanner.image, alt: assistanceBanner.title },
    title: assistanceBanner.title,
    description: assistanceBanner.banner_description?.replace(/<[^>]*>/g, '') || '',
  };

  const adaptedCards = assistanceCards?.results?.map((card: any) => ({
    id: card.id,
    imageUrl: card.images?.[0]?.image || '',
    imageAlt: card.title,
    title: card.title,
    description: card.description?.replace(/<[^>]*>/g, '') || '',
    onLearnMoreClick: () => {}, 
  })) || [];

  const downDescription = assistanceBanner.down_description?.replace(/<[^>]*>/g, '') || '';

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <Assistance tradeHouses={adaptedCards} downDescription={downDescription} />
    </>
  );
};
