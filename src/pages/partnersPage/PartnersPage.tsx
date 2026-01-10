import { PartnersHero } from '@modules/partners-module'
import { PartnersList } from '@modules/partners-module/components/partners-list/PartnersList'

export const PartnersPage = () => {
  return (
    <div className="partners-page">
      <PartnersHero />
      <PartnersList />
    </div>
  )
}
