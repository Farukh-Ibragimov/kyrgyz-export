import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs'
import React from 'react'
import BackgroundImage from '../../../../shared/assets/images/AboutPageHeroBackground.png'
import styles from './AboutHero.module.scss'

export const AboutHero: React.FC = () => {
  const backgroundStyle = {
    background: `
      linear-gradient(85.81deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.66%),
      url(${BackgroundImage})
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    // objectFit: 'cover',
  }

  return (
    <section
      className={styles.hero}
      style={backgroundStyle}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>О центре</h1>
          <p className={styles.description}>
            Мы помогаем бизнесу выходить на международные рынки, продвигая кыргызскую продукцию за
            рубеж.
          </p>
        </div>
      </div>
    </section>
  )
}
