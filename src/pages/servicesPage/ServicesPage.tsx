import { ProfessionalServicesBlock, ServicesHero } from '@modules/services-page-module'
import { ServicesAccordionsBlock } from '@modules/services-page-module/components/services-accordions-block/ServicesAccordionsBlock'
import { FC } from 'react'

export const ServicesPage: FC = () => {
  return (
    <div className="services-page">
      <ServicesHero />
      <ProfessionalServicesBlock />
      <ServicesAccordionsBlock />
    </div>
  )
}
