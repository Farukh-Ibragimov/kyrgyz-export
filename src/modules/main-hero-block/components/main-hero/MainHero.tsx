import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { ContactFormData } from '@shared/ui/contactForm/types/types' // ← ДОБАВИЛИ импорт типа
import { ContactForm } from '@shared/ui/contactForm/view/ContactForm'
import React, { useState } from 'react'
import MainVideoDemo from '../../../../shared/assets/videos/demo-video.mp4'
import styles from './MainHero.module.scss'

export const MainHero: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const handleConsultationClick = () => {
    setIsContactModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsContactModalOpen(false)
  }

  const handleFormSubmit = (formData: ContactFormData) => {
    console.log('Form submitted:', formData)
    // Здесь можно отправить данные на бекенд
  }

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.content}>
            <h1 className={styles.title}>Экспорт. Рост. Будущее</h1>
            <p className={styles.description}>
              {`«КыргызЭкспорт» помогает компаниям выходить
на международные рынки и укреплять позиции отечественного бизнеса
за рубежом. Мы поддерживаем экспортёров, вдохновляем на
масштабное мышление и создаём новые возможности
для развития`}
            </p>
            <CustomButton
              color='orange'
              variant='primary'
              className={styles.get_consultation_btn}
              onClick={handleConsultationClick}
            >
              Получить консультацию
            </CustomButton>
          </div>

          <div className={styles.media}>
            <video
              className={styles.video}
              controls
              controlsList='nodownload'
              autoPlay
              muted
              loop
              playsInline
              poster='/images/video-poster.jpg'
            >
              <source
                src={MainVideoDemo}
                type='video/mp4'
              />
              Ваш браузер не поддерживает видео
            </video>
          </div>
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
