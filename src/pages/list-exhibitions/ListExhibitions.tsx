import { FC } from 'react'
import { Typography } from '@shared/ui/typography/view/Typography'
import { HeroBlock } from '@modules/exhibitions-block'

export const ListExhibitions: FC = () => {
  return (
    <>
      <HeroBlock/>
      <Typography
        variant={'h2'}
        color={'black'}
      >
        Exhibitions
      </Typography>
    </>
  )
}