import styles from './Goals.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';
import { useAboutCenterSections } from '@hooks/useAboutCenter';

export const Goals: React.FC = () => {
  const { data: sections, isLoading } = useAboutCenterSections();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const goalsSection = sections?.find(section => section.title === 'Цели центра');
  
  // Extract goals from description (assuming they are in <p> tags)
  const goalsList = goalsSection?.description
    ?.replace(/<[^>]*>/g, '')
    ?.split('\n')
    ?.filter(line => line.trim())
    ?.map(line => line.trim()) || [];

  return (
    <section className={styles.goals}>
      <Container className={styles.container}>
        <div className={styles.leftBlock}>
          <Typography variant='h4' className={styles.title}>
            {goalsSection?.title || 'Цели центра'}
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
          {goalsSection?.image && (
            <img src={goalsSection.image} alt={goalsSection.title} className={styles.image} />
          )}
        </div>
      </Container>
    </section>
  );
};
