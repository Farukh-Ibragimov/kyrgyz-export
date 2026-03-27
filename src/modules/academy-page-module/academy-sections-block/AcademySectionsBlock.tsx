import styles from './AcademySectionsBlock.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useExportAcademySections } from '@hooks/useExportAcademy';

export const AcademySectionsBlock: FC = () => {
  const { data: sections, isLoading, error } = useExportAcademySections();

  if (isLoading) {
    return <div>Loading sections...</div>;
  }

  if (error || !sections) {
    return <div>Error loading sections</div>;
  }

  return (
    <section className={styles.academySections}>
      <Container className={styles.container}>
        <Typography variant='h3' className={styles.title}>
          7 шагов для экспорта
        </Typography>

        <div className={styles.stepsContainer}>
          <div className={styles.steps}>
            {sections.map((section: any, index: number) => (
              <div key={section.id} className={styles.step}>
                <div className={styles.stepNumber}>
                  <Typography variant='h4' color='white' weight='bold'>
                    {index + 1}
                  </Typography>
                </div>
                <div className={styles.stepContent}>
                  <Typography variant='h6' className={styles.stepTitle}>
                    {section.title}
                  </Typography>
                  <Typography variant='body' className={styles.stepDescription}>
                    <span dangerouslySetInnerHTML={{ __html: section.description }} />
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
