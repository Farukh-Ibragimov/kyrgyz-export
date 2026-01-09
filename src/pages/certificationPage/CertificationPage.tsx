import { CertificationText } from '@modules/certification-module'
import { CertificationButtons } from '@modules/certification-module/components/certification-buttons/CertificationButtons'
import { CertificationHero } from '@modules/certification-module/components/certification-hero/CertificationHero'
import { CertificationSlider } from '@modules/certification-module/components/certification-slider/CertificationSlider'

export const CertificationPage = () => {
  return (
    <div className='certification-page'>
      <CertificationHero />
      <CertificationText />
      <CertificationSlider />
      <CertificationButtons />
    </div>
  )
}
