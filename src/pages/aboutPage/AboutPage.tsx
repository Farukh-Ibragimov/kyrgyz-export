import { AboutHero, Goals, History, Leadership, Structure } from '@modules/about-page-module/components'
import { FC } from 'react'

export const AboutPage: FC = () => {
  return (
    <div className="about-page">
      <AboutHero />
      <History />
      <Goals />
      <Leadership />
      <Structure />
    </div>
  )
}
