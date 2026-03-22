import styles from './Goals.module.scss';
import GoalImage from '@shared/assets/images/GoalsBackground.jpg';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';

export const Goals: React.FC = () => {
  const goalsList = [
    'Поддержка отечественных производителей',
    'Развитие экспортного потенциала Кыргызстана',
    'Продвижение кыргызской продукции за рубежом',
    `Содействие выходу бизнеса на международные
рынки`,
    'Поиск и установление партнерств за границей',
  ];

  return (
    <section className={styles.goals}>
      <Container className={styles.container}>
        <div className={styles.leftBlock}>
          <Typography variant='h4' className={styles.title}>
            Цели центра
          </Typography>
          <ul className={styles.list}>
            {goalsList.map((goal, index) => (
              <li key={index} className={styles.listItem}>
                <Typography variant='largeBody' weight='regular'>
                  {goal}
                </Typography>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.rightBlock}>
          <img src={GoalImage} alt='Цели центра' className={styles.image} />
        </div>
      </Container>
    </section>
  );
};
