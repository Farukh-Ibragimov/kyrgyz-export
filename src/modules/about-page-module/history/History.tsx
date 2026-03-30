import styles from './History.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import React from 'react';
import { useAboutCenterSections } from '@hooks/useAboutCenter';

export const History: React.FC = () => {
  const { data: sections, isLoading } = useAboutCenterSections();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const historySection = sections?.find(section => section.title === 'Наша история');

  return (
    <section className={styles.history}>
      <Container>
        <div className={styles.content}>
          <Typography variant='h4' className={styles.title}>
            {historySection?.title || 'Наша история'}
          </Typography>
          <Typography variant='largeBody' weight='regular' className={styles.description}>
            {historySection?.description?.replace(/<[^>]*>/g, '') || ''}
          </Typography>
        </div>
      </Container>
    </section>
  );
};
