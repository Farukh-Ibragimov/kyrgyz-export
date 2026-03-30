import styles from './ExportStepsBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { StepsToExport } from '@shared/ui/cards/stepsToExport/view/StepsToExport';
import React, { useState, useEffect } from 'react';
import { Typography } from '@shared/ui';
import { useStepsExporting } from '@hooks/useStepsExporting';
import type { StepItem, StepResource } from '../../../types/api';

export const ExportStepsBlock: React.FC = () => {
  const { data: stepsData, isLoading } = useStepsExporting();
  const [activeStep, setActiveStep] = useState<number>(1);

  const stepsList = stepsData?.[0]?.steps || [];

  useEffect(() => {
    if (stepsList.length > 0 && !stepsList.find(s => s.order === activeStep)) {
      setActiveStep(stepsList[0].order);
    }
  }, [stepsList, activeStep]);

  if (isLoading) {
    return <div>Loading steps...</div>;
  }

  const activeText = stepsList.find((item: StepItem) => item.order === activeStep);

  const handleStepClick = (stepNumber: number) => {
    setActiveStep(stepNumber);
  };

  return (
    <section className={styles.exportStepsBlock}>
      <Container className={styles.container}>
        <div className={styles.headerBlock}>
          <Typography variant='h5' className={styles.title}>
            {stepsData?.[0]?.title}
          </Typography>
          <Typography variant='body' weight='regular' className={styles.description}>
            <div dangerouslySetInnerHTML={{ __html: stepsData?.[0]?.description || '' }} />
          </Typography>
        </div>

        <div className={styles.contentBlocks}>
          <div className={styles.stepsBlock}>
            <div className={styles.stepsList}>
              {stepsList.map((step: StepItem) => (
                <StepsToExport
                  key={step.id}
                  stepNumber={step.order}
                  title={step.title}
                  isActive={activeStep === step.order}
                  onClick={handleStepClick}
                  className={styles.stepCard}
                />
              ))}
            </div>
          </div>

          <div className={styles.textBlock}>
            <Typography variant='h6'>
              {activeText?.title}
            </Typography>
            <Typography variant='body' weight='regular' className={styles.stepDescription}>
              <div dangerouslySetInnerHTML={{ __html: activeText?.description || '' }} />
            </Typography>

            {activeText?.resources && activeText.resources.length > 0 && (
              <div className={styles.resources}>
                <ul className={styles.resourcesList}>
                  {activeText.resources.map((resource: StepResource) => (
                    <li key={resource.id} className={styles.resourceItem}>
                      <a 
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className={styles.resourceLink}
                      >
                        {resource.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};
