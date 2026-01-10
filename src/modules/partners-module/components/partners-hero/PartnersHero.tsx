import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs'
import React from 'react'
import PartnersHeroBackground from '../../../../shared/assets/images/PartnersHeroBackground.jpg'
import styles from './PartnersHero.module.scss'

export const PartnersHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{
        background: `linear-gradient(85.76deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.72%), url(${PartnersHeroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />
        <div className={styles.content}>
          <h1 className={styles.title}>Партнеры</h1>

          <p className={styles.description}>
            Центр «Кыргыз Экспорт» предоставляет широкий спектр услуг для поддержки предпринимателей
            на международных рынках. Мы сопровождаем компании на всех этапах экспортной
            деятельности: от консультаций и обучения до сертификации продукции и поиска зарубежных
            партнёров.
          </p>
        </div>
      </div>
    </section>
  )
}
