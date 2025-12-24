import { CustomButton } from '@shared/ui/button/view/CustomButton'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { paths } from '@shared/constants/consts'
import styles from './ExportStepsPromo.module.scss'

export const ExportStepsPromo: React.FC = () => {
  const navigate = useNavigate()

  const handleButtonClick = () => {
    navigate(paths.stepsToExport)
  }

  return (
    <section className={styles.exportStepsPromo}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>7 шагов для экспорта</h2>
          <p className={styles.description}>
            Вы хотите успешно экспортировать свою продукцию, но не знаете, с чего начать? 
            Всего за 7 шагов Агентство поможет вам начать экспортный путь. В руководстве 
            для экспортеров вы узнаете все о том, как подготовиться к выходу на международный 
            рынок; от определения перспективных экспортных рынков до разработки стратегии 
            выхода на рынок и составления плана действий.
          </p>
          
          <div className={styles.buttonContainer}>
            <CustomButton
              color='blue'
              variant='secondary'
              onClick={handleButtonClick}
              className={styles.button}
            >
              Подробнее
            </CustomButton>
          </div>
        </div>
      </div>
    </section>
  )
}