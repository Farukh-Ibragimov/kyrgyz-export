import { ReviewsCard } from '@shared/ui/cards/reviewsCard/view/ReviewsCard'
import React from 'react'
import { reviewsData } from './data/reviews-data'
import styles from './ReviewsBlock.module.scss'

export const ReviewsBlock: React.FC = () => {

  return (
    <section className={styles.reviewsBlock}>
      <div className={styles.container}>
        <h2 className={styles.title}>Обзоры</h2>
        
        <div className={styles.cards}>
          {reviewsData.map((review) => (
            <ReviewsCard
              key={review.id}
              imageUrl={review.imageUrl}
              imageAlt={review.title}
              title={review.title}
              date={review.date}
              description={review.description}
              className={styles.reviewCard}
            />
          ))}
        </div>
      </div>
    </section>
  )
}