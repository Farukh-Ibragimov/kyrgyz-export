import { FC, useMemo, useState } from 'react';
import { useMissionBanner, useMissionCards, useMissionFilters } from '@hooks/useMission';
import { CustomHeroBlock } from '@modules/custom-hero-block';
import { ExhibitionsList } from '@modules/exhibitions-block';
import { IEventItem } from '@modules/exhibitions-block/exhibitions-list/types/types';
import { resolveImageUrl } from '@shared/lib/resolveAssetUrl';
import { LoadingBlock } from '@modules/loading-module';

const FIELD_MAP: Record<string, string> = {
  sectors: 'sector',
  countries: 'country',
  statuses: 'status',
  months: 'month',
};

export const ListExhibitionsPage: FC = () => {
  const { data: missionBanner, isLoading: bannerLoading, error: bannerError } = useMissionBanner();
  const { data: missionCards, isLoading: cardsLoading, error: cardsError } = useMissionCards();
  const { data: missionFilters } = useMissionFilters();

  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [appliedFilters, setAppliedFilters] = useState<Record<string, string[]>>({});

  const allEvents: IEventItem[] = useMemo(() => {
    if (!missionCards?.results) return [];
    return missionCards.results.map((card: any) => ({
      id: card.id,
      imageUrl: resolveImageUrl(card.images[0]?.image),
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
  }, [missionCards]);
  const filteredEvents = useMemo(() => {
    const activeKeys = Object.keys(appliedFilters).filter(
      (k) => (appliedFilters[k] || []).length > 0,
    );
    if (activeKeys.length === 0) return allEvents;

    return allEvents.filter((event: any) => {
      return activeKeys.every((key) => {
        const values = appliedFilters[key];
        const field = FIELD_MAP[key] || key;
        const itemValue = event[field];
        if (itemValue === undefined || itemValue === null) return false;
        return values.some(
          (v) => String(itemValue).toLowerCase() === String(v).toLowerCase(),
        );
      });
    });
  }, [allEvents, appliedFilters]);

  if (bannerLoading || cardsLoading) return <LoadingBlock />;
  if (bannerError || cardsError || !missionBanner || !missionCards) {
    return <div>Error loading exhibitions</div>;
  }

  const heroData = {
    id: missionBanner.id,
    image: { src: missionBanner.image, alt: missionBanner.title },
    title: missionBanner.title,
    description: missionBanner.description.replace(/<[^>]*>/g, ''),
  };

  const handleApply = (next: Record<string, string[]>) => setAppliedFilters(next);
  const handleReset = () => {
    setSelected({});
    setAppliedFilters({});
  };

  return (
    <>
      <CustomHeroBlock data={heroData} />
      <ExhibitionsList
        events={filteredEvents}
        categoriesData={missionFilters}
        selected={selected}
        onSelectedChange={setSelected}
        onApplyFilters={handleApply}
        onResetFilters={handleReset}
      />
    </>
  );
};