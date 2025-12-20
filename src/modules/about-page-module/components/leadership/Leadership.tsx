import { PersonCard } from '@shared/ui/cards/personCard/view/PersonCard'
import React from 'react'
import Person1Image from '../../../../shared/assets/images/Person1.jpg'
import Person2Image from '../../../../shared/assets/images/Person2.jpg'
import styles from './Leadership.module.scss'

export const Leadership: React.FC = () => {
  return (
    <section className={styles.leadership}>
      <div className={styles.container}>
        <h2 className={styles.title}>Руководство</h2>

        <div className={styles.cards}>
          <PersonCard
            imageUrl={Person1Image}
            imageAlt='Таалайбек Айбек уулу Асанов'
            name='Таалайбек Айбек уулу Асанов'
            position='Генеральный директор. Руководство центром и стратегическое развитие.'
            className={styles.personCard}
          />

          <PersonCard
            imageUrl={Person2Image}
            imageAlt='Жанара Тургунбаевна Токтосунова'
            name='Жанара Тургунбаевна Токтосунова'
            position='Зам. директора. Внешнеэкономическая деятельность и экспортные связи.'
            className={styles.personCard}
          />
        </div>
      </div>
    </section>
  )
}
