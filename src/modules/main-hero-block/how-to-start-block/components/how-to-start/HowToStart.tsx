import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { ContactFormData } from '@shared/ui/contactForm/types/types' // ← ДОБАВИЛИ импорт типа
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm'
import React, { useState } from 'react'
import BackgroundImage from '../../../../../shared/assets/images/MainBgStart.jpg'
import styles from './HowToStart.module.scss'

export const HowToStart: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const handleStartClick = () => {
    setIsContactModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsContactModalOpen(false)
  }

  // ИСПРАВИЛИ тип параметра
  const handleFormSubmit = (formData: ContactFormData) => {
    console.log('Start export form submitted:', formData)
    // Здесь можно отправить данные на бэкенд
  }

  return (
    <>
      <section
        className={styles.howToStart}
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className={styles.container}>
          <h2 className={styles.title}>Как начать экспорт</h2>

          <p className={styles.description}>
            {`Начать экспорт может любая компания, готовая развивать свой бизнес за пределами Кыргызстана. 
Первый шаг — это выбор продукции и анализ её конкурентоспособности на зарубежных рынках. Затем важно 
подготовить документы, привести производство к международным стандартам и изучить условия торговли с
выбранной страной. На каждом этапе вы можете рассчитывать на нашу поддержку: мы предоставляем консультации,
помогаем с сертификацией, логистикой и поиском надёжных партнёров.`}
          </p>

          <CustomButton
            onClick={handleStartClick}
            className={styles.startButton}
            variant='primary'
            color='orange'
          >
            Начать
          </CustomButton>
        </div>
      </section>

      <ContactForm
        isOpen={isContactModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
      />
    </>
  )
}
