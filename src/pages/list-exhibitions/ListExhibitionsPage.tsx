import { FC, useState } from 'react';
import { useMissionBanner, useMissionCards, useMissionFilters, useMissionFiltered } from '@hooks/useMission';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExhibitionsList } from '@modules/exhibitions-block';
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar';
import { IEventItem } from '@modules/exhibitions-block/exhibitions-list/types/types';
import { missionService } from '../../api/services/missions_partners.service';

export const ListExhibitionsPage: FC = () => {
  const { data: missionBanner, isLoading: bannerLoading, error: bannerError } = useMissionBanner();
  const { data: missionCards, isLoading: cardsLoading, error: cardsError } = useMissionCards();
  const { data: missionFilters } = useMissionFilters();
  const [activeFilters, setActiveFilters] = useState<Record<string, string> | null>(null);
  
  const { data: filteredMissionData, isLoading: isFilteredLoading } = useMissionFiltered(activeFilters);

  if (bannerLoading || cardsLoading || isFilteredLoading) {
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

  const dataToUse = (activeFilters && filteredMissionData) ? filteredMissionData : missionCards;
  const adaptedEvents: IEventItem[] = dataToUse.results.map((card: any) => ({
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

  const handleFiltersApply = (filters: Record<string, string>) => {
    console.log('ListExhibitionsPage - handleFiltersApply called with:', filters);
    setActiveFilters(Object.keys(filters).length > 0 ? filters : null);
  };

  // Тестовая функция для проверки API
  const testApiWithFilters = async () => {
    console.log('Testing API with sector=Сектор 2');
    try {
      const response = await missionService.getMissions({ sector: 'Сектор 2' });
      console.log('API response with sector filter:', response);
    } catch (error) {
      console.error('API error:', error);
    }
  };

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <div className='filt'>
        <FilterBar filtersData={missionFilters} onApply={handleFiltersApply} />
      </div>
      <ExhibitionsList events={adaptedEvents} categoriesData={missionFilters} />
    </>
  );
};
