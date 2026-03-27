import { FC } from 'react';
import { useMissionBanner, useMissionCards, useMissionFilters } from '@hooks/useMission';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExhibitionsList } from '@modules/exhibitions-block';
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar';
import { IEventItem } from '@modules/exhibitions-block/exhibitions-list/types/types';

export const ListExhibitionsPage: FC = () => {
  const { data: missionBanner, isLoading: bannerLoading, error: bannerError } = useMissionBanner();
  const { data: missionCards, isLoading: cardsLoading, error: cardsError } = useMissionCards();
  const { data: missionFilters } = useMissionFilters();

  if (bannerLoading || cardsLoading) {
    return <div>Loading exhibitions...</div>;
  }

  if (bannerError || cardsError || !missionBanner || !missionCards) {
    return <div>Error loading exhibitions</div>;
  }

  const heroData = {
    id: missionBanner.id,
    image: { src: missionBanner.image, alt: missionBanner.title },
    title: missionBanner.title,
    description: missionBanner.description.replace(/<[^>]*>/g, ''),
  };

  // Convert MissionCard to IEventItem format
  const adaptedEvents: IEventItem[] = missionCards.results.map((card: any) => ({
    id: card.id,
    imageUrl: card.images[0]?.image || '/images/default-exhibition.jpg',
    imageAlt: card.title,
    date: card.date,
    title: card.title,
    duration: card.period || '',
    location: card.location,
    organizer: card.participants || '',
    description: card.description.replace(/<[^>]*>/g, ''),
    sector: card.sector,
    category: 'trade-mission' as const,
    period: card.period,
    participants: card.participants,
    card_category: card.card_category,
    country: card.country,
    status: card.status,
    month: card.month,
    images: card.images,
    details: card.details,
  }));

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <div className='filt'>
        <FilterBar filtersData={missionFilters} />
      </div>
      <ExhibitionsList events={adaptedEvents} categoriesData={missionFilters} />
    </>
  );
};
