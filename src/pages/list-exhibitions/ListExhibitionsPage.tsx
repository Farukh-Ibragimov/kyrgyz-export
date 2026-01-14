import { FC } from 'react';
import { ExhibitionsList, ExhHeroBlock } from '@modules/exhibitions-block';
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar';
import { events } from '@shared/constants/consts';

export const ListExhibitionsPage: FC = () => {
  return (
    <>
      <ExhHeroBlock />
      <FilterBar />
      <ExhibitionsList events={events} />
    </>
  );
};
