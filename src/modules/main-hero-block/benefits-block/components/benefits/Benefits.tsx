import React from 'react'
import Image1 from '../assets/benefit1.jpg'
import Image2 from '../assets/benefit2.jpg'
import Image3 from '../assets/benefit3.jpg'
import styles from './Benefits.module.scss'

export const Benefits: React.FC = () => {
  return (
    <section className={styles.benefits}>
      <div className={styles.container}>
        <div className={styles.images}>
          <img
            src={Image1}
            alt='Экспорт преимущество 1'
            className={styles.image1}
          />
          <img
            src={Image2}
            alt='Экспорт преимущество 2'
            className={styles.image2}
          />
          <img
            src={Image3}
            alt='Экспорт преимущество 3'
            className={styles.image3}
          />
        </div>

        <div className={styles.content}>
          <h2 className={styles.title}>Почему экспорт это выгодно?</h2>
          <p className={styles.description}>
            «Почему экспорт выгоден? Потому что он открывает для вашего бизнеса новые горизонты. С
            выходом на международные рынки вы расширяете круг покупателей, увеличиваете прибыль и
            становитесь частью глобальной экономики. Это шанс заявить о себе за пределами
            Кыргызстана, наладить прочные партнёрства и развивать бренд на новом уровне. Чем шире
            рынок, тем устойчивее и перспективнее ваш бизнес. Экспорт — это путь к долгосрочному
            успеху.
          </p>
        </div>
      </div>
    </section>
  )
}
