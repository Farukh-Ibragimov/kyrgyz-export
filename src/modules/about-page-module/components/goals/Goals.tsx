import React from 'react'
import GoalImage from '../../../../shared/assets/images/GoalsBackground.jpg'
import styles from './Goals.module.scss'

export const Goals: React.FC = () => {
  const goalsList = [
    'Поддержка отечественных производителей',
    'Развитие экспортного потенциала Кыргызстана',
    'Продвижение кыргызской продукции за рубежом',
    `Содействие выходу бизнеса на международные
рынки`,
    'Поиск и установление партнерств за границей',
  ]

  return (
    <section className={styles.goals}>
      <div className={styles.container}>
        <div className={styles.leftBlock}>
          <h2 className={styles.title}>Цели центра</h2>
          <ul className={styles.list}>
            {goalsList.map((goal, index) => (
              <li
                key={index}
                className={styles.listItem}
              >
                {goal}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.rightBlock}>
          <img
            src={GoalImage}
            alt='Цели центра'
            className={styles.image}
          />
        </div>
      </div>
    </section>
  )
}
