import styles from './AcademySectionsBlock.module.scss';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { useExportAcademySections } from '@shared/hooks/useMainPageData';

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

        <div className={styles.description}>
          <Typography variant='body' className={styles.descriptionText}>
            Вы хотите успешно экспортировать свою продукцию, но не знаете, с чего начать? Всего за 7
            шагов Агентство поможет вам начать экспортный путь. В руководстве для экспортеров вы
            узнаете все о том, как подготовиться к выходу на международный рынок; от определения
            перспективных экспортных рынков до разработки стратегии выхода на рынок и составления
            плана действий.
          </Typography>
        </div>

        <div className={styles.stepsContainer}>
          <div className={styles.steps}>
            {sections.map((section, index) => (
              <div key={section.id} className={styles.step}>
                <div className={styles.stepNumber}>
                  <Typography variant='h4' color='white' weight='bold'>
                    {index + 1}
                  </Typography>
                </div>
                <div className={styles.stepContent}>
                  <Typography variant='h5' className={styles.stepTitle}>
                    {section.title}
                  </Typography>
                  <div
                    className={styles.stepDescription}
                    dangerouslySetInnerHTML={{ __html: section.description }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
