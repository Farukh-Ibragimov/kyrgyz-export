import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs'
import React from 'react'
import TradeHousesBackground from '../../../../shared/assets/images/TradeHousesHeroBackground.jpg'
import styles from './TradeHousesHero.module.scss'

export const TradeHousesHero: React.FC = () => {
  return (
    <section 
      className={styles.hero}
      style={{
        backgroundImage: `linear-gradient(85.81deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 99.66%), url(${TradeHousesBackground})`
      }}
    >
      <div className={styles.container}>
        <BreadCrumbs />
        
        <div className={styles.content}>
          <h1 className={styles.title}>Торговые дома и представительства</h1>
          <p className={styles.description}>
            Каталог крупных торговых домов и их представительств — удобно, красиво 
            и с необычными формами. Нажмите на карточку, чтобы узнать больше о каждом представителе.
          </p>
        </div>
      </div>
    </section>
  )
}