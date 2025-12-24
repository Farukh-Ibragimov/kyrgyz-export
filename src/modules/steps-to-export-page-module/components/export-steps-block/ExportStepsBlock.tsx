import { StepsToExport } from '@shared/ui/cards/stepsToExport/view/StepsToExport'
import React, { useState } from 'react'
import { linksBlockLinks, stepsData } from './data/steps-data'
import styles from './ExportStepsBlock.module.scss'

export const ExportStepsBlock: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1)

  const handleStepClick = (stepNumber: number) => {
    setActiveStep(stepNumber)
  }

  return (
    <section className={styles.exportStepsBlock}>
      <div className={styles.container}>
        <div className={styles.headerBlock}>
          <h2 className={styles.title}>7 шагов для экспорта</h2>
          <p className={styles.description}>
            Краткое описание блока (опционально, до 250 символов): как использовать пошаговую
            панель, на что обратить внимание и где искать дополнительную информацию.
          </p>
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
              <h3 className={styles.infoTitle}>Текущее положение на рынке и амбиции</h3>
              <p className={styles.infoText}>
                Лимит этого блока: до 1000 символов. Опишите текущее положение компании: ключевые
                товары и преимущества, соответствие международным стандартам, производственные
                мощности и стабильность поставок. Укажите ограничения: узкие места в логистике и
                финансах, потребность в сертификации, зависимость от отдельных контрагентов.
                Сформулируйте амбиции и измеримые цели экспорта: приоритетные рынки и каналы,
                целевые объёмы, сроки и KPI пилотной поставки. Рекомендации: выполните SWOT, сузьте
                2–3 приоритета, подготовьте план сертификации и расчёт P&L, оцените риски
                (юридические, валютные, операционные), задайте бюджет и дорожную карту на 6–12
                месяцев.
              </p>

              <div className={styles.links}>
                <ul className={styles.linksList}>
                  {linksBlockLinks.map((link) => (
                    <li
                      key={link.url}
                      className={styles.linkItem}
                    >
                      <a
                        href={link.url}
                        className={styles.link}
                        target='_blank'
                        rel='noopener noreferrer'
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}