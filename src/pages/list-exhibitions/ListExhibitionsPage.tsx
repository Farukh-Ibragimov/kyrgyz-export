import { FC } from 'react'
import { ExhibitionsList, HeroBlock } from '@modules/exhibitions-block'
import { FilterBar } from '@shared/ui/filter-bar/view/FilterBar'
import { events } from '@shared/constants/consts'

export const ListExhibitionsPage: FC = () => {
  return (
    <>
      <HeroBlock/>
      <FilterBar/>
      <ExhibitionsList events={events}/>
    </>
  )
}