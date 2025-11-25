import { CustomButton } from '@shared/ui/button/view/CustomButton'
import { Input } from '@shared/ui/input/view/Input'
import { PhoneField } from '@shared/ui/phoneField/view/PhoneField'
import { SuccessModal } from '@shared/ui/successModal/view/SuccessModal'
import { TextareaInput } from '@shared/ui/textareaInput/view/TextareaInput'
import React, { useEffect, useRef, useState } from 'react'
import { ContactFormData, ContactFormErrors, ContactFormProps } from '../types/types'
import styles from './ContactForm.module.scss'

export const ContactForm: React.FC<ContactFormProps> = ({
  isOpen,
  onClose,
  onSubmit,
  onClear,
  initialData = {},
  className = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    description: '',
    ...initialData,
  })

  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [touched, setTouched] = useState<{ [key in keyof ContactFormData]?: boolean }>({})
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)

  const modalRef = useRef<HTMLDivElement>(null)

  const phoneRegex = /^\+?[\d\s\-()]+$/
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const validateField = (field: keyof ContactFormData, value: string): string | undefined => {
    switch (field) {
      case 'name':
        if (!value.trim()) return 'Имя обязательно для заполнения'
        if (value.trim().length < 2) return 'Имя должно содержать минимум 2 символа'
        return undefined

      case 'phone':
        if (!value.trim()) return 'Телефон обязателен для заполнения'
        if (!phoneRegex.test(value)) return 'Неверный формат телефона'
        if (value.replace(/\D/g, '').length < 10) return 'Телефон должен содержать минимум 10 цифр'
        return undefined

      case 'email':
        if (!value.trim()) return 'Email обязателен для заполнения'
        if (!emailRegex.test(value)) return 'Неверный формат email'
        return undefined

      case 'description':
        if (!value.trim()) return 'Описание обязательно для заполнения'
        if (value.trim().length < 10) return 'Описание должно содержать минимум 10 символов'
        return undefined

      default:
        return undefined
    }
  }

  const validateForm = (): boolean => {
    const newErrors: ContactFormErrors = {}

    Object.keys(formData).forEach((field) => {
      const error = validateField(
        field as keyof ContactFormData,
        formData[field as keyof ContactFormData],
      )
      if (error) {
        newErrors[field as keyof ContactFormData] = error
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  const isFormEmpty = !formData.name && !formData.phone && !formData.email && !formData.description

  const handleInputChange = (field: keyof ContactFormData) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    if (touched[field]) {
      const error = validateField(field, value)
      setErrors((prev) => ({
        ...prev,
        [field]: error,
      }))
    }
  }

  const handleInputBlur = (field: keyof ContactFormData) => () => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }))

    const error = validateField(field, formData[field])
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }))
  }

  const handleSubmit = () => {
    const allTouched = {
      name: true,
      phone: true,
      email: true,
      description: true,
    }
    setTouched(allTouched)

    if (validateForm()) {
      onSubmit?.(formData)
      onClose()
      setIsSuccessModalOpen(true)
    }
  }

  const handleClear = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      description: '',
    })
    setErrors({})
    setTouched({})
    onClear?.()
  }

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        name: '',
        phone: '',
        email: '',
        description: '',
      })
      setErrors({})
      setTouched({})
    }
  }, [isOpen])

  if (!isOpen && !isSuccessModalOpen) return null

  return (
    <>
      {isOpen && (
        <div className={styles.overlay}>
          <div
            ref={modalRef}
            className={`${styles.contactForm} ${className}`}
          >
            {/* Заголовок и кнопка закрытия */}
            <div className={styles.header}>
              <h2 className={styles.title}>Контактная форма</h2>
              <button
                className={styles.closeButton}
                onClick={onClose}
              >
                ✕
              </button>
            </div>

            <p className={styles.subtitle}>Заполните форму, чтобы связаться с нами.</p>

            <div className={styles.form}>
              <div className={styles.field}>
                <Input
                  label='Имя'
                  placeholder='Имя'
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  onBlur={handleInputBlur('name')}
                  error={!!errors.name}
                  errorText={errors.name}
                  helperText={errors.name ? 'Введите ваше имя' : undefined}
                />
              </div>

              <div className={styles.field}>
                <PhoneField
                  label='Номер телефона'
                  placeholder='+996 (555) 000-000'
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  onBlur={handleInputBlur('phone')}
                  error={!!errors.phone}
                  errorText={errors.phone}
                  helperText={errors.phone ? 'Введите ваш номер телефона' : undefined}
                />
              </div>

              <div className={styles.field}>
                <Input
                  label='Адрес электронной почты'
                  placeholder='olivia@untitledui.com'
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  onBlur={handleInputBlur('email')}
                  error={!!errors.email}
                  errorText={errors.email}
                  helperText={errors.email ? 'Введите ваш email' : undefined}
                />
              </div>

              <div className={styles.field}>
                <TextareaInput
                  label='Описание'
                  placeholder='Введите текст'
                  value={formData.description}
                  onChange={handleInputChange('description')}
                  onBlur={handleInputBlur('description')}
                  error={!!errors.description}
                  errorText={errors.description}
                  helperText={errors.description ? 'Опишите вашу проблему или вопрос' : undefined}
                  rows={4}
                />
              </div>

              <div className={styles.info}>
                <p>Информация: О сроках обратной связи.</p>
                <p>Мы отвечаем в течение 1-2 рабочих дней.</p>
              </div>

              {/* Кнопки */}
              <div className={styles.buttons}>
                <CustomButton
                  color='blue'
                  variant='text'
                  onClick={handleClear}
                  disabled={isFormEmpty}
                  className={styles.clearButton}
                >
                  Очистить форму
                </CustomButton>
                <CustomButton
                  color='blue'
                  variant='primary'
                  onClick={handleSubmit}
                  className={styles.submitButton}
                >
                  Отправить
                </CustomButton>
              </div>
            </div>
          </div>
        </div>
      )}

      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </>
  )
}