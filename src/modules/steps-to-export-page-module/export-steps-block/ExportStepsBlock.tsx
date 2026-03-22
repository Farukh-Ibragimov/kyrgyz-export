import { stepsData } from './data/steps-data';
import styles from './ExportStepsBlock.module.scss';
import { Container } from '@shared/ui/container/view/Container';
import { StepsToExport } from '@shared/ui/cards/stepsToExport/view/StepsToExport';
import React, { useState } from 'react';
import { Typography } from '@shared/ui';

export const ExportStepsBlock: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const activeText = stepsData.find((item) => item.stepNumber === activeStep);

  const handleStepClick = (stepNumber: number) => {
    setActiveStep(stepNumber);
  };

  return (
    <section className={styles.exportStepsBlock}>
      <Container className={styles.container}>
        <div className={styles.headerBlock}>
          <Typography variant='h5' className={styles.title}>
            7 шагов для экспорта
          </Typography>
          <Typography variant='body' weight='regular' className={styles.description}>
            Краткое описание блока (опционально, до 250 символов): как использовать пошаговую
            панель, на что обратить внимание и где искать дополнительную информацию.
          </Typography>
        </div>

        <div className={styles.contentBlocks}>
          <div className={styles.stepsBlock}>
            <div className={styles.stepsList}>
              {stepsData.map((step) => (
                <StepsToExport
                  key={step.id}
                  stepNumber={step.stepNumber}
                  title={step.title}
                  isActive={activeStep === step.stepNumber}
                  onClick={handleStepClick}
                  className={styles.stepCard}
                />
              ))}
            </div>
          </div>

          <div className={styles.infoBlock}>
            <div className={styles.infoContent}>
              <Typography variant='h6' className={styles.infoTitle}>
                {activeText?.title}
              </Typography>
              <Typography variant='microBody' className={styles.infoText}>
                {activeText?.description.map((item) => (
                  <>
                    {item} <br />
                  </>
                ))}
              </Typography>

              <div className={styles.links}>
                <ul className={styles.linksList}>
                  {activeText?.links.map((link) => (
                    <li key={link.url} className={styles.linkItem}>
                      <a
                        href={link.url}
                        className={styles.link}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        <Typography variant='microBody' color='primary'>
                          {link.label}
                        </Typography>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
