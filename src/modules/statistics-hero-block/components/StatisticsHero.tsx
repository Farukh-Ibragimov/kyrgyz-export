import { BreadCrumbs } from '@shared/ui/bread-crumbs/view/BreadCrumbs'
import React from 'react'
import StatisticsBackground from '../../../shared/assets/images/StatisticsHeroBlock.jpg'
import styles from './StatisticsHero.module.scss'

export const StatisticsHero: React.FC = () => {
  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${StatisticsBackground})` }}
    >
      <div className={styles.container}>
        <BreadCrumbs />

        <div className={styles.content}>
          <h1 className={styles.title}>Статистика</h1>
          <p className={styles.description}>
            Статистика — это наука, которая изучает разные явления и процессы с помощью чисел. Она
            собирает данные, анализирует их и делает выводы о том, как что-то меняется или
            развивается со временем. Статистика помогает понять реальную картину происходящего и
            принимать решения, основанные на фактах, а не на догадках.
          </p>
        </div>
      </div>
    </section>
  )
}
